import { useState } from "react"
import axios from "axios"
import "./index.css"

function App() {

  const [movie, setMovie] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState("")

  const searchMovie = async () => {
    try {
      setError("")
      const apiKey = "c831052"
      const url = `https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`
      const res = await axios.get(url)

      if (res.data.Response === "False") {
        setError("Movie not found")
        setData(null)
      } else {
        setData(res.data)
      }
    } catch {
      setError("Error fetching data")
    }
  }

  return (
    <div className="app">
      <h1>Movie Search Application</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        onChange={(e) => setMovie(e.target.value)}
      />

      <button onClick={searchMovie}>Search</button>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="card">
          <img src={data.Poster} alt={data.Title} />
          <h2>{data.Title}</h2>
          <p>Year: {data.Year}</p>
          <p>IMDB Rating: {data.imdbRating}</p>
        </div>
      )}
    </div>
  )
}

export default App
