import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import {
  FaHeart,
  FaRegHeart,
  FaVideo,
  FaDumbbell,
  FaBullseye,
  FaArrowLeft,
  FaCheck,
} from 'react-icons/fa'

import { FaPersonRunning } from 'react-icons/fa6'

import { getExerciseById } from '../services/exerciseAPI'
import ExerciseImage from '../components/ExerciseImage'

function ExerciseDetails() {
  const { id } = useParams()

  const [exercise, setExercise] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const loadExercise = async () => {
      setLoading(true)
      setError('')

      try {
        // Get only the exercise we need
        const foundExercise =
          await getExerciseById(id)

        if (!foundExercise) {
          throw new Error('Exercise not found')
        }

        setExercise(foundExercise)

        // Check if exercise is already a favorite
        const favorites =
          JSON.parse(
            localStorage.getItem(
              'fittrackFavorites'
            )
          ) || []

        const saved = favorites.some(
          (item) =>
            String(item.id) ===
            String(foundExercise.id)
        )

        setIsFavorite(saved)
      } catch (err) {
        console.error(
          'Error loading exercise:',
          err
        )

        setError(
          'Unable to load exercise details.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadExercise()
  }, [id])

  const toggleFavorite = () => {
    if (!exercise) return

    const favorites =
      JSON.parse(
        localStorage.getItem(
          'fittrackFavorites'
        )
      ) || []

    const alreadyFavorite =
      favorites.some(
        (item) =>
          String(item.id) ===
          String(exercise.id)
      )

    let updatedFavorites

    if (alreadyFavorite) {
      updatedFavorites =
        favorites.filter(
          (item) =>
            String(item.id) !==
            String(exercise.id)
        )
    } else {
      updatedFavorites = [
        ...favorites,
        exercise,
      ]
    }

    localStorage.setItem(
      'fittrackFavorites',
      JSON.stringify(updatedFavorites)
    )

    setIsFavorite(!alreadyFavorite)

    window.dispatchEvent(
      new Event('favoritesUpdated')
    )
  }

  if (loading) {
    return (
      <div className="bg-light min-vh-100">
        <div className="container py-5 text-center">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">
              Loading...
            </span>
          </div>

          <p className="text-muted mt-3 mb-0">
            Loading exercise...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-light min-vh-100">
        <div className="container py-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">
              <h4 className="fw-bold text-danger mb-3">
                Exercise Not Found
              </h4>

              <p className="text-muted mb-4">
                {error}
              </p>

              <Link
                to="/exercises"
                className="btn btn-primary"
              >
                <FaArrowLeft className="me-2" />
                Back to Exercises
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const youtubeUrl =
    `https://www.youtube.com/results?search_query=` +
    encodeURIComponent(
      `${exercise.name} exercise demonstration`
    )

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-3 py-md-4">

        <Link
          to="/exercises"
          className="btn btn-outline-primary btn-sm mb-3"
        >
          <FaArrowLeft className="me-2" />
          Back to Exercises
        </Link>

        <div className="card border-0 shadow-sm overflow-hidden">

          {/* Exercise Image */}
          <ExerciseImage
            exerciseId={exercise.id}
            exerciseName={exercise.name}
            height="350px"
            loading="eager"
          />

          <div className="card-body p-3 p-md-4">

            {/* Title + Favorite */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

              <div>
                <span className="badge bg-primary mb-2">
                  EXERCISE
                </span>

                <h1 className="h3 fw-bold text-capitalize mb-0">
                  {exercise.name}
                </h1>
              </div>

              <button
                type="button"
                className={`btn btn-sm ${
                  isFavorite
                    ? 'btn-danger'
                    : 'btn-outline-danger'
                }`}
                onClick={toggleFavorite}
              >
                {isFavorite ? (
                  <FaHeart className="me-2" />
                ) : (
                  <FaRegHeart className="me-2" />
                )}

                {isFavorite
                  ? 'Saved'
                  : 'Save Favorite'}
              </button>

            </div>

            {/* Exercise Information */}
            <div className="row g-2 mb-4">

              <div className="col-12 col-sm-4">
                <div className="bg-light rounded p-3 h-100">

                  <FaPersonRunning
                    className="text-primary mb-2"
                    size={20}
                  />

                  <small className="text-muted d-block">
                    Body Part
                  </small>

                  <strong className="text-capitalize">
                    {exercise.bodyPart}
                  </strong>

                </div>
              </div>

              <div className="col-12 col-sm-4">
                <div className="bg-light rounded p-3 h-100">

                  <FaBullseye
                    className="text-primary mb-2"
                    size={20}
                  />

                  <small className="text-muted d-block">
                    Target Muscle
                  </small>

                  <strong className="text-capitalize">
                    {exercise.target}
                  </strong>

                </div>
              </div>

              <div className="col-12 col-sm-4">
                <div className="bg-light rounded p-3 h-100">

                  <FaDumbbell
                    className="text-primary mb-2"
                    size={20}
                  />

                  <small className="text-muted d-block">
                    Equipment
                  </small>

                  <strong className="text-capitalize">
                    {exercise.equipment}
                  </strong>

                </div>
              </div>

            </div>

            {/* About */}
            <section className="mb-4">

              <h4 className="fw-bold mb-2">
                About This Exercise
              </h4>

              <p className="text-muted small mb-0">
                {exercise.description ||
                  `The ${exercise.name} is an exercise that targets the ${exercise.target} and focuses on the ${exercise.bodyPart}.`}
              </p>

            </section>

            {/* YouTube */}
            <section className="mb-4">

              <div className="card border-0 shadow-sm">

                <div className="card-body p-3 p-md-4">

                  <div className="d-flex align-items-center gap-3 mb-3">

                    <div
                      className="bg-danger-subtle text-danger rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                      style={{
                        width: '48px',
                        height: '48px',
                      }}
                    >
                      <FaVideo size={22} />
                    </div>

                    <div>
                      <h5 className="fw-bold mb-1">
                        Exercise Demonstration
                      </h5>

                      <p className="text-muted small mb-0">
                        Learn the correct movement and technique.
                      </p>
                    </div>

                  </div>

                  <div className="bg-light rounded p-3">

                    <p className="text-muted small mb-3">
                      Watch a demonstration of{' '}
                      <strong className="text-capitalize text-dark">
                        {exercise.name}
                      </strong>{' '}
                      on YouTube.
                    </p>

                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-danger btn-sm"
                    >
                      <FaVideo className="me-2" />
                      Watch Demonstration
                    </a>

                  </div>

                </div>

              </div>

            </section>

            {/* Instructions */}
            <section className="mb-4">

              <h4 className="fw-bold mb-3">
                How to Perform
              </h4>

              {exercise.instructions?.length > 0 ? (

                <div className="d-flex flex-column gap-3">

                  {exercise.instructions.map(
                    (instruction, index) => (

                      <div
                        key={index}
                        className="d-flex gap-2 align-items-start"
                      >

                        <div
                          className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center flex-shrink-0"
                          style={{
                            width: '28px',
                            height: '28px',
                          }}
                        >
                          <FaCheck size={11} />
                        </div>

                        <p className="small mb-0 pt-1">
                          {instruction}
                        </p>

                      </div>

                    )
                  )}

                </div>

              ) : (

                <p className="text-muted small">
                  No instructions available.
                </p>

              )}

            </section>

            {/* Secondary Muscles */}
            {exercise.secondaryMuscles?.length > 0 && (

              <section>

                <h4 className="fw-bold mb-3">
                  Secondary Muscles
                </h4>

                <div className="d-flex flex-wrap gap-2">

                  {exercise.secondaryMuscles.map(
                    (muscle) => (

                      <span
                        key={muscle}
                        className="badge bg-secondary-subtle text-secondary text-capitalize px-3 py-2"
                      >
                        {muscle}
                      </span>

                    )
                  )}

                </div>

              </section>

            )}

          </div>
        </div>

      </div>
    </div>
  )
}

export default ExerciseDetails