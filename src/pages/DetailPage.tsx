import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Typography,
  Stack,
  CircularProgress,
  Button,
  CardMedia,
  Chip,
  Link as MuiLink,
  Alert,
} from "@mui/material";

interface AnimeDetail {
  title: string;
  images: { jpg: { image_url: string } };
  synopsis: string;
  episodes: number | null;
  score: number | null;
  rating: string;
  type: string;
}

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [anime, setAnime] = useState<AnimeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnimeDetail = () => {
    if (!id) return;
    setLoading(true);
    setError(null);

    axios
      .get(`https://api.jikan.moe/v4/anime/${id}`)
      .then((res) => setAnime(res.data.data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Anime not found."
            : "Failed to fetch anime details. Please try again."
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAnimeDetail();
  }, [id]);

  if (loading)
    return (
      <Stack alignItems="center" sx={{ mt: 5 }}>
        <CircularProgress />
      </Stack>
    );

  if (error)
    return (
      <Container sx={{ mt: 5 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={fetchAnimeDetail}>
            Retry
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </Stack>
      </Container>
    );

  if (!anime)
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h6">Anime not found.</Typography>
        <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Container>
    );

  // Function to determine rating color (match SearchPage style)
  const getRatingColor = (rating: string) => {
    if (!rating) return "default";
    if (rating.includes("R")) return "error";
    if (rating === "PG-13") return "primary";
    return "success";
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Button variant="contained" onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Back
      </Button>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        alignItems={{ xs: "center", md: "flex-start" }}
      >
        {/* Anime Image */}
        <CardMedia
          component="img"
          image={anime.images.jpg.image_url}
          alt={anime.title}
          sx={{ maxWidth: { xs: 250, md: 350 }, borderRadius: 3, boxShadow: 3 }}
        />

        {/* Anime Info */}
        <Stack spacing={1} sx={{ maxWidth: { xs: "100%", md: "600px" } }}>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {anime.title}
          </Typography>

          {/* Rating Chip */}
          <Chip
            label={anime.rating ?? "N/A"}
            color={getRatingColor(anime.rating)}
            sx={{ my: 1 }}
          />

          <Typography variant="body1">
            {anime.synopsis ?? "Synopsis not available."}
          </Typography>
          <Typography variant="body2">
            <strong>Episodes:</strong> {anime.episodes ?? "N/A"}
          </Typography>
          <Typography variant="body2">
            <strong>Score:</strong> {anime.score ?? "N/A"}
          </Typography>
          <Typography variant="body2">
            <strong>Type:</strong> {anime.type ?? "N/A"}
          </Typography>

          {/* Watch Online Buttons */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 2 }}>
            <Button
              variant="contained"
              component={MuiLink}
              href={`https://myanimelist.net/anime.php?q=${encodeURIComponent(
                anime.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              MyAnimeList
            </Button>
            <Button
              variant="contained"
              color="secondary"
              component={MuiLink}
              href={`https://www.crunchyroll.com/search?from=search&q=${encodeURIComponent(
                anime.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Crunchyroll
            </Button>
            <Button
              variant="contained"
              color="success"
              component={MuiLink}
              href={`https://9anime.pl/search?keyword=${encodeURIComponent(
                anime.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              9anime
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
};

export default DetailPage;
