import { Link } from 'react-router-dom'
import { FaDumbbell, FaArrowLeft } from 'react-icons/fa'

function NotFound() {
  return (
    <div className="min-vh-100 bg-light d-flex align-items-center">
      <div className="container text-center">

        <div
          className="d-flex justify-content-center align-items-center rounded-circle bg-white shadow-sm mx-auto mb-4"
          style={{
            width: '120px',
            height: '120px',
          }}
        >
          <FaDumbbell
            size={55}
            className="text-primary"
          />
        </div>

        <h1 className="display-1 fw-bold text-primary">
          404
        </h1>

        <h2 className="fw-bold mb-3">
          Page Not Found
        </h2>

        <p className="text-muted mb-4">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="btn btn-primary btn-lg"
        >
          <FaArrowLeft className="me-2" />
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default NotFound