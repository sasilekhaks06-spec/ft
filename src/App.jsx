import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'

import Home from './pages/Home'
import Exercises from './pages/Exercises'
import ExerciseDetails from './pages/ExerciseDetails'
import MuscleGroups from './pages/MuscleGroups'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'

import Footer from './components/Footer'
//controls main structure of fittrack
function App() {
  return (
    <>
      {/* Navigation Header */}
      <Header />

      {/* Application Routes */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/exercises"
          element={<Exercises />}
        />

        <Route
          path="/exercises/:id"
          element={<ExerciseDetails />}
        />

        <Route
          path="/muscles"
          element={<MuscleGroups />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        {/* Page/wildcard routes for invalid URLs */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      {/* Footer appears on all pages */}
      <Footer />
    </>
  )
}

export default App