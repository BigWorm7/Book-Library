import { Link, Outlet } from 'react-router'

function Layout() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Book Library</Link>
        <Link to="/bookmarks">Bookmarks</Link>
      </nav>

      <main>
        <Outlet />
      </main>

       <footer className="footer">
        <p>Created by: Maciej Ziaja</p>
        <p>biblioteka ksiazek 2026</p>
      </footer>
    </>
  )
}

export default Layout