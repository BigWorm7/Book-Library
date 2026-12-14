
import { Link } from 'react-router'
import { useBookmarks } from '../context/BookmarkContext'

function BookCard({ book }) {
  const { bookmarks, toggleBookmark } = useBookmarks()

  const isBookmarked = bookmarks.some(
    savedBook => savedBook.key === book.key
  )

  return (
    <div className="book-card">

      <Link to={`/book/${book.key.split('/').pop()}`} className="book-card-link">

        <img
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : 'https://placehold.co/200x300?text=No+Cover'
          }
          alt={book.title}
          loading="lazy"
          decoding="async"
        />

        <h3>{book.title}</h3>

        <p>{book.author_name?.[0] || 'Unknown author'}</p>

      </Link>

      <button
        className="bookmark-button"
        onClick={() => toggleBookmark(book)}
      >
        {isBookmarked ? 'Bookmarked' : 'Bookmark'}
      </button>

    </div>
  )
}

export default BookCard
