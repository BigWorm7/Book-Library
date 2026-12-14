
import BookCard from '../components/BookCard'
import { useBookmarks } from '../context/BookmarkContext'

function Bookmarks() {
  const { bookmarks } = useBookmarks()

  return (
    <div className="container">

      <header>
        <h1>Bookmarks</h1>
        <p>Here lien your saved books</p>
      </header>

      {bookmarks.length === 0 ? (
        <h2>you havent saved any books</h2>
      ) : (
        <div className="book-grid">

          {bookmarks.map(book => (
            <BookCard key={book.key} book={book} />
          ))}

        </div>
      )}

    </div>
  )
}

export default Bookmarks
