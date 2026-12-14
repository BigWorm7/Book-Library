
import { useEffect, useState } from 'react'
import BookCard from '../components/BookCard'

function Library() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(
      //mozna zmienac ilosc pobieranych ksiazek 
      'https://openlibrary.org/search.json?q=fiction&fields=key,title,author_name,first_publish_year,cover_i&limit=24'
    )
      .then(response => {
        if (!response.ok) {
          throw new Error('fetch errorr')
        }

        return response.json()
      })
      .then(data => {
        setBooks(data.docs)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <h2>Loading books...</h2>
  }

  if (error) {
    return <h2>error loading books</h2>
  }

  return (
    <div className="cont">

      <header>
        <h1>My Book Library</h1>
        <p>Discover your next favorite book</p>
      </header>

      <div className="book-grid">

        {books.map(book => (
          <BookCard key={book.key} book={book} />
        ))}

      </div>

    </div>
  )
}

export default Library
