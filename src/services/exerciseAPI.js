const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
    'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
  },
}

// Get exercises for the Exercises page
export const getExercises = async (
  limit = 12,
  offset = 0
) => {
  try {
    const results = []
    let currentOffset = offset

    while (results.length < limit) {
      const remaining = limit - results.length
      const batchSize = Math.min(12, remaining)

      const url =
        `https://exercisedb.p.rapidapi.com/exercises` +
        `?sortMethod=id` +
        `&offset=${currentOffset}` +
        `&limit=${batchSize}` +
        `&sortOrder=ascending`

      const response = await fetch(url, options)

      if (!response.ok) {
        throw new Error(
          `API request failed: ${response.status}`
        )
      }

      const data = await response.json()
console.log('Batch received:', data.length)
      results.push(...data)

      if (data.length === 0) {
        break
      }

      currentOffset += data.length
    }

    console.log(
      `Requested ${limit} exercises, received ${results.length}`
    )

    return results
  } catch (error) {
    console.error(
      'Error fetching exercises:',
      error
    )

    throw error
  }
}

// Get ONE exercise by ID
export const getExerciseById = async (
  exerciseId
) => {
  const url =
    `https://exercisedb.p.rapidapi.com/exercises/exercise/` +
    `${encodeURIComponent(exerciseId)}`

  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      throw new Error(
        `API request failed: ${response.status}`
      )
    }

    const data = await response.json()

    return data
  } catch (error) {
    console.error(
      `Error fetching exercise ${exerciseId}:`,
      error
    )

    throw error
  }
}

// Exercise image cache
const imageCache = new Map()

// Get exercise image
export const getExerciseImage = async (
  exerciseId,
  resolution = 360
) => {
  if (imageCache.has(exerciseId)) {
    return imageCache.get(exerciseId)
  }

  const url =
    `https://exercisedb.p.rapidapi.com/image` +
    `?exerciseId=${encodeURIComponent(exerciseId)}` +
    `&resolution=${resolution}`

  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      throw new Error(
        `Image request failed: ${response.status}`
      )
    }

    const blob = await response.blob()

    const imageObjectUrl =
      URL.createObjectURL(blob)

    imageCache.set(
      exerciseId,
      imageObjectUrl
    )

    return imageObjectUrl
  } catch (error) {
    console.error(
      `Error fetching image for exercise ${exerciseId}:`,
      error
    )

    throw error
  }
}