import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

import {
  FaDumbbell,
  FaHeart,
  FaHome,
  FaBullseye,
} from 'react-icons/fa'

function Header() {
  const [favoriteCount, setFavoriteCount] = useState(0)

  useEffect(() => {
    const updateFavoriteCount = () => {
      const favorites =
        JSON.parse(
          localStorage.getItem('fittrackFavorites')
        ) || []

      setFavoriteCount(favorites.length)
    }

    updateFavoriteCount()

    window.addEventListener(
      'favoritesUpdated',
      updateFavoriteCount
    )

    return () => {
      window.removeEventListener(
        'favoritesUpdated',
        updateFavoriteCount
      )
    }
  }, [])

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
        >
          <FaDumbbell className="me-2" />
          FitTrack
        </Link>


        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#fitTrackNavbar"
          aria-controls="fitTrackNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        {/* Navigation */}
        <div
          className="collapse navbar-collapse"
          id="fitTrackNavbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* Home */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
              >
                <FaHome className="me-1" />
                Home
              </Link>
            </li>


            {/* Exercises */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/exercises"
              >
                <FaDumbbell className="me-1" />
                Exercises
              </Link>
            </li>


            {/* Muscle Groups */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/muscles"
              >
                <FaBullseye className="me-1" />
                Muscle Groups
              </Link>
            </li>


            {/* Favorites */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/favorites"
              >
                <FaHeart className="me-1" />
                Favorites

                <span className="badge bg-danger ms-2">
                  {favoriteCount}
                </span>
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Header