import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaHeart,
  FaArrowRight,
  FaTrash,
  FaDumbbell,
} from 'react-icons/fa'

import ExerciseImage from '../components/ExerciseImage'

function Favorites() {
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(
      localStorage.getItem('fittrackFavorites')
    ) || []
  )

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(
      (exercise) => exercise.id !== id
    )

    setFavorites(updatedFavorites)

    localStorage.setItem(
      'fittrackFavorites',
      JSON.stringify(updatedFavorites)
    )

    window.dispatchEvent(
      new Event('favoritesUpdated')
    )
  }

  return (
    <div className="bg-light min-vh-100">

      {/* Page Header */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">

          <div
            className="d-flex justify-content-center align-items-center rounded-circle bg-white mx-auto mb-3"
            style={{
              width: '80px',
              height: '80px',
            }}
          >
            <FaHeart
              size={35}
              className="text-danger"
            />
          </div>

          <h1 className="display-5 fw-bold">
            My Favorites
          </h1>

          <p className="text-white-50 mb-0">
            Your saved exercises in one place
          </p>

        </div>
      </section>


      <div className="container py-5">

        {/* Favorite Count */}
        {favorites.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <h4 className="fw-bold mb-1">
                Saved Exercises
              </h4>

              <p className="text-muted mb-0">
                {favorites.length}{' '}
                {favorites.length === 1
                  ? 'exercise'
                  : 'exercises'}{' '}
                saved
              </p>
            </div>

            <Link
              to="/exercises"
              className="btn btn-outline-primary"
            >
              <FaDumbbell className="me-2" />
              Find More
            </Link>

          </div>
        )}


        {/* Empty State */}
        {favorites.length === 0 ? (

          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">

              <div
                className="d-flex justify-content-center align-items-center rounded-circle bg-light mx-auto mb-4"
                style={{
                  width: '120px',
                  height: '120px',
                }}
              >
                <FaHeart
                  size={55}
                  className="text-danger"
                />
              </div>

              <h3 className="fw-bold">
                No Favorites Yet
              </h3>

              <p className="text-muted mb-4">
                Start exploring exercises and save the
                ones you want to come back to.
              </p>

              <Link
                to="/exercises"
                className="btn btn-primary btn-lg"
              >
                Explore Exercises
                <FaArrowRight className="ms-2" />
              </Link>

            </div>
          </div>

        ) : (

          /* Favorite Cards */
          <div className="row g-4">

            {favorites.map((exercise) => (

              <div
                className="col-sm-6 col-lg-4 col-xl-3"
                key={exercise.id}
              >

                <div className="card h-100 border-0 shadow-sm">

                  {/* Exercise Image */}
                  <ExerciseImage
                    exerciseId={exercise.id}
                    exerciseName={exercise.name}
                    height="180px"
                  />


                  {/* Card Body */}
                  <div className="card-body d-flex flex-column">

                    <h5 className="fw-bold text-capitalize mb-3">
                      {exercise.name}
                    </h5>


                    {/* Tags */}
                    <div className="d-flex flex-wrap gap-2 mb-3">

                      <span className="badge bg-primary-subtle text-primary text-capitalize">
                        {exercise.bodyPart}
                      </span>

                      <span className="badge bg-secondary-subtle text-secondary text-capitalize">
                        {exercise.target}
                      </span>

                    </div>


                    {/* Equipment */}
                    <p className="text-muted small mb-4">
                      <strong>Equipment:</strong>{' '}
                      <span className="text-capitalize">
                        {exercise.equipment}
                      </span>
                    </p>


                    {/* Buttons */}
                    <div className="d-flex gap-2 mt-auto">

                      <Link
                        to={`/exercises/${exercise.id}`}
                        className="btn btn-primary btn-sm flex-grow-1"
                      >
                        View Exercise
                        <FaArrowRight className="ms-2" />
                      </Link>

                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() =>
                          removeFavorite(exercise.id)
                        }
                        title="Remove from favorites"
                        aria-label={`Remove ${exercise.name} from favorites`}
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  )
}

export default Favorites