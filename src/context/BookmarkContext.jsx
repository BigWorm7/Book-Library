
import { createContext, useContext, useEffect, useState } from 'react'

const BookmarkContext = createContext()

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    const savedBookmarks = localStorage.getItem('bookmarks')

    return savedBookmarks ? JSON.parse(savedBookmarks) : []
  })

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks))
  }, [bookmarks])

  function toggleBookmark(book) {
    setBookmarks(currentBookmarks => {
      const alreadyBookmarked = currentBookmarks.some(
        savedBook => savedBook.key === book.key
      )

      if (alreadyBookmarked) {
        return currentBookmarks.filter(
          savedBook => savedBook.key !== book.key
        )
      }

      return [...currentBookmarks, book]
    })
  }

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  )
}

export function useBookmarks() {
  return useContext(BookmarkContext)
}
