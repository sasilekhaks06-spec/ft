import { Link } from 'react-router-dom'

import {
  FaDumbbell,
  FaArrowRight,
  FaHeart,
  FaBullseye,
  FaSearch,
} from 'react-icons/fa'

import './Home.css'

function Home() {
  return (
    <main className="home-page">

      {/* Background glow */}
      <div className="home-glow home-glow-one" />
      <div className="home-glow home-glow-two" />

      <div className="home-container">

      
        {/* HERO */}
       

        <section className="home-hero">

          {/* MAIN FITTRACK LOGO */}
          <div className="home-logo">
            <FaDumbbell />
          </div>

          <div className="home-eyebrow">
            <span />
            FITTRACK FITNESS
            <span />
          </div>

          <h1>
            The ultimate Fitness
            <br />
            <span>companion</span>
          </h1>

          <p className="home-description">
               Explore exercises, discover targeted
                workouts and improve your fitness
                with FitTrack.
          </p>

          <div className="home-actions">

            <Link
              to="/exercises"
              className="home-primary-button"
            >
              Explore Exercises
              <FaArrowRight />
            </Link>

            <Link
              to="/muscles"
              className="home-secondary-button"
            >
              Muscle Groups
            </Link>

          </div>

        </section>

   
        {/* FEATURES */}
       

        <section className="home-features">

          <div className="home-section-heading">

            <span>
              WHY FITTRACK
            </span>

            <h2>
              Everything you need
              <br />
              to train better.
            </h2>

          </div>

          <div className="feature-grid">

            {/* CARD 1 */}
            <Link
              to="/exercises"
              className="feature-card"
            >

              <div className="feature-icon blue">
                <FaSearch />
              </div>

              <div className="feature-content">

                <span>
                  01
                </span>

                <h3>
                  Explore Exercises
                </h3>

                <p>
                  Browse exercises and find
                  movements that match your
                  training goals.
                </p>

              </div>

              <FaArrowRight className="feature-arrow" />

            </Link>

            {/* CARD 2 */}
            <Link
              to="/muscles"
              className="feature-card"
            >

              <div className="feature-icon purple">
                <FaBullseye />
              </div>

              <div className="feature-content">

                <span>
                  02
                </span>

                <h3>
                  Target Muscles
                </h3>

                <p>
                  Explore exercises by body part
                  and target muscle.
                </p>

              </div>

              <FaArrowRight className="feature-arrow" />

            </Link>

            {/* CARD 3 */}
            <Link
              to="/favorites"
              className="feature-card"
            >

              <div className="feature-icon red">
                <FaHeart />
              </div>

              <div className="feature-content">

                <span>
                  03
                </span>

                <h3>
                  Save Favorites
                </h3>

                <p>
                  Keep your favorite exercises
                  together for easy access.
                </p>

              </div>

              <FaArrowRight className="feature-arrow" />

            </Link>

          </div>

        </section>

      </div>

    </main>
  )
}

export default Home