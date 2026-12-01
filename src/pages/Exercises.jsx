import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import {
  FaSearch,
  FaHeart,
  FaRegHeart,
  FaDumbbell,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaSlidersH,
  FaTimes,
} from 'react-icons/fa'

import { getExercises } from '../services/exerciseAPI'
import ExerciseImage from '../components/ExerciseImage'

function Exercises() {
  const [searchParams] = useSearchParams()

  const targetFromUrl = searchParams.get('target')

  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [bodyPart, setBodyPart] = useState('all')
  const [target, setTarget] = useState(
    targetFromUrl || 'all'
  )
  const [equipment, setEquipment] = useState('all')

  const [showFilters, setShowFilters] = useState(false)

  const [favorites, setFavorites] = useState(() => {
    return (
      JSON.parse(
        localStorage.getItem('fittrackFavorites')
      ) || []
    )
  })

  const exercisesPerPage = 12

  useEffect(() => {
    const loadExercises = async () => {
      setLoading(true)
      setError('')

      try {
        const offset =
          (page - 1) * exercisesPerPage

        const data = await getExercises(
          exercisesPerPage,
          offset
        )

        setExercises(data)
      } catch (err) {
        console.error(err)
        setError(
          'Unable to load exercises. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadExercises()
  }, [page])

  const toggleFavorite = (exercise) => {
    const exists = favorites.some(
      (item) => item.id === exercise.id
    )

    const updated = exists
      ? favorites.filter(
          (item) => item.id !== exercise.id
        )
      : [...favorites, exercise]

    setFavorites(updated)

    localStorage.setItem(
      'fittrackFavorites',
      JSON.stringify(updated)
    )

    window.dispatchEvent(
      new Event('favoritesUpdated')
    )
  }

  const clearFilters = () => {
    setSearch('')
    setBodyPart('all')
    setTarget('all')
    setEquipment('all')
    setPage(1)
  }

  const hasFilters =
    search ||
    bodyPart !== 'all' ||
    target !== 'all' ||
    equipment !== 'all'

  const filteredExercises = exercises.filter(
    (exercise) => {
      const matchesSearch =
        exercise.name
          ?.toLowerCase()
          .includes(search.toLowerCase())

      const matchesBodyPart =
        bodyPart === 'all' ||
        exercise.bodyPart === bodyPart

      const matchesTarget =
        target === 'all' ||
        exercise.target === target

      const matchesEquipment =
        equipment === 'all' ||
        exercise.equipment === equipment

      return (
        matchesSearch &&
        matchesBodyPart &&
        matchesTarget &&
        matchesEquipment
      )
    }
  )

  if (loading) {
    return (
      <main className="exercise-page">

        <div className="exercise-loading">

          <div className="loading-orb">
            <FaDumbbell size={32} />
          </div>

          <div className="loading-line" />

          <h3>Loading exercises</h3>

          <p>
            Preparing your training library...
          </p>

        </div>

      </main>
    )
  }

  if (error) {
    return (
      <main className="exercise-page">

        <div className="exercise-error">

          <div className="error-icon">
            <FaDumbbell />
          </div>

          <h2>Unable to load exercises</h2>

          <p>{error}</p>

          <button
            className="premium-button"
            onClick={() =>
              window.location.reload()
            }
          >
            Try Again
          </button>

        </div>

      </main>
    )
  }

  return (
    <main className="exercise-page">

      {/* Background decoration */}
      <div className="page-glow page-glow-one" />
      <div className="page-glow page-glow-two" />

      <div className="exercise-container">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <header className="exercise-header">

          <div className="header-copy">

            <div className="eyebrow">
              <span className="eyebrow-line" />
              FITTRACK / EXERCISE LIBRARY
            </div>

            <h1>
              Train with
              <span> purpose.</span>
            </h1>

            <p>
              Discover movements, target specific
              muscles and build a workout that works
              for you.
            </p>

          </div>

          <div className="header-icon">

            <FaDumbbell size={42} />

          </div>

        </header>

        {/* ================================= */}
        {/* SEARCH */}
        {/* ================================= */}

        <section className="search-area">

          <div className="search-box">

            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search exercises..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch('')}
              >
                <FaTimes />
              </button>
            )}

          </div>

          <button
            className={`filter-button ${
              showFilters ? 'active' : ''
            }`}
            onClick={() =>
              setShowFilters(!showFilters)
            }
          >
            <FaSlidersH />
            Filters
          </button>

        </section>

        
        {/* FILTERS */}
      

        {showFilters && (
          <section className="filter-panel">

            <div className="filter-heading">

              <div>
                <span>FILTER WORKOUTS</span>
                <h3>
                  Find what you're looking for
                </h3>
              </div>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="clear-filters"
                >
                  Clear all
                </button>
              )}

            </div>

            <div className="filter-grid">

              <div className="filter-field">
                <label>BODY PART</label>

                <select
                  value={bodyPart}
                  onChange={(e) => {
                    setBodyPart(e.target.value)
                    setPage(1)
                  }}
                >
                  <option value="all">
                    All body parts
                  </option>
                  <option value="back">
                    Back
                  </option>
                  <option value="cardio">
                    Cardio
                  </option>
                  <option value="chest">
                    Chest
                  </option>
                  <option value="lower arms">
                    Lower Arms
                  </option>
                  <option value="lower legs">
                    Lower Legs
                  </option>
                  <option value="neck">
                    Neck
                  </option>
                  <option value="shoulders">
                    Shoulders
                  </option>
                  <option value="upper arms">
                    Upper Arms
                  </option>
                  <option value="upper legs">
                    Upper Legs
                  </option>
                  <option value="waist">
                    Waist
                  </option>
                </select>
              </div>

              <div className="filter-field">
                <label>TARGET MUSCLE</label>

                <select
                  value={target}
                  onChange={(e) => {
                    setTarget(e.target.value)
                    setPage(1)
                  }}
                >
                  <option value="all">
                    All muscles
                  </option>
                  <option value="abs">
                    Abs
                  </option>
                  <option value="biceps">
                    Biceps
                  </option>
                  <option value="triceps">
                    Triceps
                  </option>
                  <option value="pectorals">
                    Chest
                  </option>
                  <option value="lats">
                    Lats
                  </option>
                  <option value="delts">
                    Shoulders
                  </option>
                  <option value="quads">
                    Quads
                  </option>
                  <option value="glutes">
                    Glutes
                  </option>
                  <option value="hamstrings">
                    Hamstrings
                  </option>
                  <option value="calves">
                    Calves
                  </option>
                  <option value="forearms">
                    Forearms
                  </option>
                  <option value="traps">
                    Traps
                  </option>
                </select>
              </div>

              <div className="filter-field">
                <label>EQUIPMENT</label>

                <select
                  value={equipment}
                  onChange={(e) => {
                    setEquipment(e.target.value)
                    setPage(1)
                  }}
                >
                  <option value="all">
                    All equipment
                  </option>
                  <option value="body weight">
                    Body Weight
                  </option>
                  <option value="cable">
                    Cable
                  </option>
                  <option value="leverage machine">
                    Machine
                  </option>
                  <option value="dumbbell">
                    Dumbbell
                  </option>
                  <option value="barbell">
                    Barbell
                  </option>
                  <option value="kettlebell">
                    Kettlebell
                  </option>
                </select>
              </div>

            </div>

          </section>
        )}

        
        {/* RESULTS BAR */}
        

        <section className="results-bar">

          <div>

            <span className="results-label">
              EXERCISES
            </span>

            <h2>
              Your training library
            </h2>

          </div>

          <div className="results-count">
            <strong>
              {filteredExercises.length}
            </strong>
            <span>available</span>
          </div>

        </section>

        
        {/* EXERCISE GRID */}
        
        {filteredExercises.length > 0 ? (

          <section className="exercise-grid">

            {filteredExercises.map(
              (exercise, index) => {

                const isFavorite =
                  favorites.some(
                    (item) =>
                      item.id === exercise.id
                  )

                return (
                  <article
                    className="premium-exercise-card"
                    key={exercise.id}
                    style={{
                      '--delay': `${index * 45}ms`,
                    }}
                  >

                    {/* IMAGE */}
                    <div className="card-image">

                      <ExerciseImage
                        exerciseId={exercise.id}
                        exerciseName={
                          exercise.name
                        }
                        height="255px"
                      />

                      <div className="image-gradient" />

                      <span className="card-number">
                        {String(index + 1).padStart(
                          2,
                          '0'
                        )}
                      </span>

                      <button
                        className={`favorite-button ${
                          isFavorite
                            ? 'favorite-active'
                            : ''
                        }`}
                        onClick={() =>
                          toggleFavorite(
                            exercise
                          )
                        }
                        title={
                          isFavorite
                            ? 'Remove favorite'
                            : 'Add favorite'
                        }
                      >
                        {isFavorite ? (
                          <FaHeart />
                        ) : (
                          <FaRegHeart />
                        )}
                      </button>

                      <div className="image-label">
                        {exercise.equipment}
                      </div>

                    </div>

                    {/* CONTENT */}
                    <div className="card-content">

                      <div className="card-tags">

                        <span className="target-tag">
                          {exercise.target}
                        </span>

                        <span className="body-tag">
                          {exercise.bodyPart}
                        </span>

                      </div>

                      <h3>
                        {exercise.name}
                      </h3>

                      <div className="card-footer">

                        <span className="equipment-text">
                          {exercise.equipment}
                        </span>

                        <Link
                          to={`/exercises/${exercise.id}`}
                          className="view-link"
                        >
                          Explore
                          <FaArrowRight />
                        </Link>

                      </div>

                    </div>

                  </article>
                )
              }
            )}

          </section>

        ) : (

          <section className="empty-state">

            <div className="empty-icon">
              <FaSearch size={28} />
            </div>

            <h2>
              Nothing found
            </h2>

            <p>
              Try another search or adjust your
              filters.
            </p>

            <button
              className="premium-button"
              onClick={clearFilters}
            >
              Reset filters
            </button>

          </section>

        )}

        {/* ================================= */}
        {/* PAGINATION */}
        {/* ================================= */}

        <nav className="pagination">

          <button
            className="pagination-button"
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
          >
            <FaChevronLeft />
          </button>

          <div className="page-indicator">

            <span>PAGE</span>

            <strong>
              {String(page).padStart(2, '0')}
            </strong>

          </div>

          <button
            className="pagination-button next"
            disabled={
              exercises.length <
              exercisesPerPage
            }
            onClick={() =>
              setPage((prev) => prev + 1)
            }
          >
            <FaChevronRight />
          </button>

        </nav>

      </div>

    </main>
  )
}

export default Exercises