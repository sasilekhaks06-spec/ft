import { Link } from 'react-router-dom'
import {
  FaDumbbell,
  FaHeartPulse,
  FaPersonRunning,
  FaBolt,
  FaArrowRight,
} from 'react-icons/fa6'

function MuscleGroups() {
  const muscleGroups = [
    {
      name: 'Abs',
      icon: <FaBolt />,
      description: 'Build and strengthen your core.',
      target: 'abs',
    },
    {
      name: 'Chest',
      icon: <FaHeartPulse />,
      description: 'Train your chest and pectoral muscles.',
      target: 'pectorals',
    },
    {
      name: 'Back',
      icon: <FaDumbbell />,
      description: 'Strengthen your back and lats.',
      target: 'lats',
    },
    {
      name: 'Biceps',
      icon: <FaDumbbell />,
      description: 'Build stronger arm muscles.',
      target: 'biceps',
    },
    {
      name: 'Triceps',
      icon: <FaDumbbell />,
      description: 'Develop your triceps and arms.',
      target: 'triceps',
    },
    {
      name: 'Shoulders',
      icon: <FaDumbbell />,
      description: 'Improve shoulder strength.',
      target: 'delts',
    },
    {
      name: 'Quads',
      icon: <FaPersonRunning />,
      description: 'Strengthen your quadriceps.',
      target: 'quads',
    },
    {
      name: 'Glutes',
      icon: <FaPersonRunning />,
      description: 'Train your glutes and lower body.',
      target: 'glutes',
    },
    {
      name: 'Hamstrings',
      icon: <FaPersonRunning />,
      description: 'Build stronger hamstrings.',
      target: 'hamstrings',
    },
    {
      name: 'Calves',
      icon: <FaPersonRunning />,
      description: 'Strengthen your calf muscles.',
      target: 'calves',
    },
  ]

  return (
    <div className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">

        <span className="badge bg-primary-subtle text-primary px-3 py-2 mb-3">
          TRAIN SMART
        </span>

        <h1 className="display-5 fw-bold">
          Choose a Muscle Group
        </h1>

        <p className="text-muted fs-5">
          Select a muscle and discover exercises for it.
        </p>

      </div>

      {/* Muscle cards */}
      <div className="row g-4">

        {muscleGroups.map((muscle) => (

          <div
            className="col-6 col-md-4 col-lg-3"
            key={muscle.target}
          >

            <div
              className="card h-100 border-0 shadow-sm"
              style={{
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
            >

              <div className="card-body text-center p-4">

                {/* Icon */}
                <div
                  className="mx-auto mb-3 rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center"
                  style={{
                    width: '75px',
                    height: '75px',
                    fontSize: '30px',
                  }}
                >
                  {muscle.icon}
                </div>

                {/* Name */}
                <h5 className="fw-bold mb-2">
                  {muscle.name}
                </h5>

                {/* Description */}
                <p
                  className="text-muted small mb-4"
                  style={{ minHeight: '42px' }}
                >
                  {muscle.description}
                </p>

                {/* Button */}
                <Link
                  to={`/exercises?target=${muscle.target}`}
                  className="btn btn-outline-primary btn-sm w-100"
                >
                  View Exercises
                  <FaArrowRight className="ms-2" />
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-5">

        <p className="text-muted mb-3">
          Not sure which muscle to train?
        </p>

        <Link
          to="/exercises"
          className="btn btn-primary px-4"
        >
          <FaDumbbell className="me-2" />
          Explore All Exercises
        </Link>

      </div>

    </div>
  )
}

export default MuscleGroups