import { useEffect, useState } from 'react'
import { getExerciseImage } from '../services/exerciseAPI'

function ExerciseImage({
  exerciseId,
  exerciseName,
  height = '230px',
  loading = 'lazy',
}) {
  const [imageUrl, setImageUrl] = useState('')
  const [loadingImage, setLoadingImage] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let mounted = true

    const loadImage = async () => {
      setLoadingImage(true)
      setError(false)

      try {
        const url = await getExerciseImage(
          exerciseId,
          360
        )

        if (mounted) {
          setImageUrl(url)
        }
      } catch (err) {
        console.error(
          'Failed to load exercise image:',
          err
        )

        if (mounted) {
          setError(true)
        }
      } finally {
        if (mounted) {
          setLoadingImage(false)
        }
      }
    }

    if (exerciseId) {
      loadImage()
    }

    return () => {
      mounted = false
    }
  }, [exerciseId])

  if (loadingImage) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          height,
          background: '#111827',
        }}
      >
        <div
          className="spinner-border text-primary"
          role="status"
        >
          <span className="visually-hidden">
            Loading image...
          </span>
        </div>
      </div>
    )
  }

  if (error || !imageUrl) {
    return (
      <div
        className="d-flex flex-column justify-content-center align-items-center text-muted"
        style={{
          height,
          background: '#111827',
        }}
      >
        <div style={{ fontSize: '50px' }}>
          🏋️
        </div>

        <small>
          Image unavailable
        </small>
      </div>
    )
  }

  return (
    <div
      className="exercise-image w-100 d-flex justify-content-center align-items-center"
      style={{
        height,
        overflow: 'hidden',
        background: '#111827',
      }}
    >
      <img
        src={imageUrl}
        alt={exerciseName}
        loading={loading}
        className="img-fluid"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  )
}

export default ExerciseImage