import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import Skeleton from "@mui/material/Skeleton";

import { Link } from "react-router-dom";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const Home = () => {
  const [query, setQuery] = useState("avengers"); // default content
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async (page = 1) => {
    if (!query) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}`
      );
      const data = await res.json();
      setMovies(data.Search || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Load default movies on page load
  useEffect(() => {
    searchMovies();
  }, []);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      {/* Search Bar */}
      <div style={{ marginBottom: "2rem" }}>
        <TextField
          label="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ width: "300px", marginRight: "1rem" }}
        />
        <Button variant="contained" onClick={() => searchMovies()}>
          Search
        </Button>
      </div>

      <Typography variant="h5" gutterBottom>
        Popular Movies
      </Typography>

      {/* Loading Skeleton */}
      {loading && (
        <Grid container spacing={2}>
          {[...Array(8)].map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
              <Skeleton variant="rectangular" height={350} />
              <Skeleton />
              <Skeleton width="60%" />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Movies Grid */}
      <Grid container spacing={3}>
        {!loading &&
          movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={movie.imdbID}>
              <Card
                sx={{
                  boxShadow: 5,
                  borderRadius: 3,
                  "&:hover": {
                    transform: "scale(1.05)",
                    transition: "0.3s",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="350"
                  image={movie.Poster}
                  alt={movie.Title}
                />
                <CardContent>
                  <Typography variant="h6">{movie.Title}</Typography>
                  <Typography color="text.secondary">
                    {movie.Year}
                  </Typography>

                  <Button
                    component={Link}
                    to={`/movie/${movie.imdbID}`}
                    variant="outlined"
                    fullWidth
                    sx={{ marginTop: 1 }}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>
    </div>
  );
};

export default Home;
