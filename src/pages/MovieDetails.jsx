import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );
      const data = await res.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  const isFavorite = favorites.some((fav) => fav.imdbID === id);

  const toggleFavorite = () => {
    let updated;
    if (isFavorite) {
      updated = favorites.filter((fav) => fav.imdbID !== id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (!movie) return <Typography>Loading...</Typography>;

  return (
    <Card sx={{ maxWidth: 900, margin: "2rem auto", padding: 2 }}>
      <CardMedia
        component="img"
        height="450"
        image={movie.Poster}
        alt={movie.Title}
      />
      <CardContent>
        <Typography variant="h4">{movie.Title}</Typography>
        <Typography>{movie.Plot}</Typography>
        <Typography>Genre: {movie.Genre}</Typography>
        <Typography>Actors: {movie.Actors}</Typography>
        <Typography>Runtime: {movie.Runtime}</Typography>
        <Typography>IMDB Rating: {movie.imdbRating}</Typography>

        <Button
          variant="contained"
          sx={{ marginTop: 2 }}
          onClick={toggleFavorite}
        >
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default MovieDetails;
