import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import { createBrowserRouter, RouterProvider } from 'react-router'

import Layout from './components/Layout'
import Library from './pages/Library'
import BookDetails from './pages/BookDetails'

import Bookmarks from './pages/Bookmarks'

import { BookmarkProvider } from './context/BookmarkContext'

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <BookmarkProvider>
        <Layout />
      </BookmarkProvider>
    ),
    children: [
      {
        index: true,
        element: <Library />
      },
      {
        path: 'book/:id',
        element: <BookDetails />
      },
      {
        path: 'bookmarks',
        element: <Bookmarks />
      }
    ]
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
