import React, { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAnime,
  setQuery,
  setPage,
  setSortOption,
  setGenres,
  setType,
  setRating,
  setSeason,
} from "../store/animeSlice";
import { RootState, AppDispatch } from "../store";
import SearchBar from "../components/SearchBar";
import AnimeCard from "../components/AnimeCard";
import {
  Container,
  Grid,
  Typography,
  Stack,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  Skeleton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

// Filters options
const genresList = [
  { id: 1, name: "Action" },
  { id: 2, name: "Adventure" },
  { id: 4, name: "Comedy" },
  { id: 8, name: "Drama" },
  { id: 10, name: "Fantasy" },
  { id: 14, name: "Horror" },
  { id: 24, name: "Sports" },
];
const typeOptions = ["TV", "Movie", "OVA", "Special"];
const ratingOptions = ["G", "PG", "PG-13", "R", "R18+"];
const seasonOptions = ["Winter", "Spring", "Summer", "Fall"];
const sortOptions = [
  { value: "popularity", label: "Most Popular" },
  { value: "score", label: "Highest Score" },
  { value: "episodes", label: "Most Episodes" },
  { value: "start_date", label: "Newest" },
  { value: "title", label: "Title" },
];

const SearchPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    searchResults,
    loading,
    totalPages,
    query,
    page,
    sortOption,
    selectedGenres,
    selectedType,
    selectedRating,
    selectedSeason,
  } = useSelector((state: RootState) => state.anime);

  const handleSearch = useCallback(
    (q: string) => {
      dispatch(setQuery(q));
      dispatch(setPage(1)); // Reset to page 1 on new search
    },
    [dispatch]
  );

  // Fetch anime whenever page, query, or any filter changes
  useEffect(() => {
    dispatch(
      fetchAnime({
        query: query, // can be empty
        page,
        sortOption,
        genres: selectedGenres.join(","),
        type: selectedType,
        rating: selectedRating,
        season: selectedSeason,
      })
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [
    dispatch,
    query,
    page,
    sortOption,
    selectedGenres,
    selectedType,
    selectedRating,
    selectedSeason,
  ]);

  return (
    <Container sx={{ py: 3 }}>
      <Typography
        variant="h3"
        sx={{
          mb: 3,
          fontWeight: "bold",
          textAlign: "center",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        Anime Search
      </Typography>

      <SearchBar onSearch={handleSearch} />

      {/* Filters & Sorting */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 3, flexWrap: "wrap" }}
      >
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortOption}
            label="Sort By"
            onChange={(e) => dispatch(setSortOption(e.target.value))}
          >
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Genre</InputLabel>
          <Select
            multiple
            value={selectedGenres}
            onChange={(e) => dispatch(setGenres(e.target.value as number[]))}
            input={<OutlinedInput label="Genre" />}
            renderValue={(selected) =>
              genresList
                .filter((g) => selected.includes(g.id))
                .map((g) => g.name)
                .join(", ")
            }
          >
            {genresList.map((genre) => (
              <MenuItem key={genre.id} value={genre.id}>
                <Checkbox checked={selectedGenres.includes(genre.id)} />
                <ListItemText primary={genre.name} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={selectedType}
            onChange={(e) => dispatch(setType(e.target.value))}
          >
            <MenuItem value="">All</MenuItem>
            {typeOptions.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Rating</InputLabel>
          <Select
            value={selectedRating}
            onChange={(e) => dispatch(setRating(e.target.value))}
          >
            <MenuItem value="">All</MenuItem>
            {ratingOptions.map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Season</InputLabel>
          <Select
            value={selectedSeason}
            onChange={(e) => dispatch(setSeason(e.target.value))}
          >
            <MenuItem value="">All</MenuItem>
            {seasonOptions.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      {/* Search Results */}
      {loading ? (
        <Grid container spacing={3}>
          {Array.from(new Array(8)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Skeleton
                variant="rectangular"
                height={250}
                sx={{ borderRadius: 3, mb: 1 }}
              />
              <Skeleton variant="text" width="70%" sx={{ mb: 0.5 }} />
              <Skeleton variant="text" width="40%" />
            </Grid>
          ))}
        </Grid>
      ) : searchResults.length === 0 ? (
        <Typography variant="h6" sx={{ mt: 5, textAlign: "center" }}>
          No anime found.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {searchResults.map((anime) => (
              <Grid item key={anime.mal_id} xs={12} sm={6} md={4} lg={3}>
                <AnimeCard
                  title={anime.title}
                  imageUrl={anime.images.jpg.image_url}
                  synopsis={anime.synopsis}
                  rating={anime.rating}
                  onClick={() => navigate(`/anime/${anime.mal_id}`)}
                />
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Stack
              direction="row"
              justifyContent="center"
              spacing={2}
              sx={{ my: 4, flexWrap: "wrap" }}
            >
              <Button
                variant="contained"
                onClick={() => !loading && dispatch(setPage(Math.max(page - 1, 1)))}
                disabled={page === 1 || loading}
              >
                Previous
              </Button>
              <Typography variant="body1" sx={{ alignSelf: "center" }}>
                Page {page} of {totalPages}
              </Typography>
              <Button
                variant="contained"
                onClick={() =>
                  !loading && dispatch(setPage(Math.min(page + 1, totalPages)))
                }
                disabled={page === totalPages || loading}
              >
                Next
              </Button>
            </Stack>
          )}
        </>
      )}
    </Container>
  );
};

export default SearchPage;
