function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-5">
      <div className="container">
        <h5 className="fw-bold mb-2">
          FitTrack
        </h5>

        <p className="text-white-50 mb-2">
          Explore exercises. Track your fitness.
        </p>

        <p className="text-white-50 small mb-0">
          © {new Date().getFullYear()} FitTrack. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer