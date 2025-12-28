import { useState, useEffect } from "react";
import { Grid, Card, CardMedia, CardContent, Button } from "@mui/material";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((movie) => movie.imdbID !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <Grid container spacing={3} padding={3}>
      {favorites.map((movie) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={movie.imdbID}>
          <Card>
            <CardMedia
              component="img"
              height="350"
              image={movie.Poster}
              alt={movie.Title}
            />
            <CardContent>
              <Button
                variant="contained"
                color="error"
                fullWidth
                onClick={() => removeFavorite(movie.imdbID)}
              >
                Remove
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Favorites;
