import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { useBookmarks } from '../context/BookmarkContext'

function BookDetails() {
  const { id } = useParams()
  const { bookmarks, toggleBookmark } = useBookmarks()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then(response => {
        if (!response.ok) {
          throw new Error('book not found')
        }

        return response.json()
      })
      .then(data => {
        setBook(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [id])

  if (loading) return <h2>Loading book...</h2>
  if (error) return <h2>error no book found</h2>

  const description =
    typeof book.description === 'string'
      ? book.description
      : book.description?.value

  const bookmarkBook = {
    key: `/works/${id}`,
    title: book.title,
    cover_i: book.covers?.[0],
    author_name: []
  }

  const isBookmarked = bookmarks.some(
    savedBook => savedBook.key === bookmarkBook.key
  )

  return (
    <div className="details-container">

      <Link to="/">← Back to Library</Link>

      <div className="book-details">

        <div className="book-cover">
          <img
            src={
              book.covers && book.covers.length > 0
                ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-M.jpg`
                : 'https://placehold.co/250x375?text=No+Cover'
            }
            alt={book.title}
          />
        </div>

        <div className="book-info">

          <h1>{book.title}</h1>

          <button
            className="bookmark-button"
            onClick={() => toggleBookmark(bookmarkBook)}
          >
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          <h3>Description</h3>
          <p>{description || 'No descriptoin'}</p>

          <h3>Subjects</h3>
          <p>
            {book.subjects
              ? book.subjects.slice(0, 10).join(', ')
              : 'No subjects available'}
          </p>

          <h3>First Published</h3>
          <p>{book.first_publish_date || 'unknown'}</p>

        </div>

      </div>

    </div>
  )
}

export default BookDetails