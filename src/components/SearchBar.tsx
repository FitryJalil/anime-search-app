import React, { useState, useEffect } from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface Props {
  value: string; // Redux query
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onSearch }) => {
  const [input, setInput] = useState(value);

  // Sync local input whenever Redux query changes
  useEffect(() => {
    setInput(value);
  }, [value]);

  // Debounce API calls
  useEffect(() => {
    const timer = setTimeout(() => onSearch(input), 250);
    return () => clearTimeout(timer);
  }, [input, onSearch]);

  return (
    <TextField
      fullWidth
      placeholder="Search for anime..."
      variant="outlined"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
      sx={{
        mb: 3,
        borderRadius: 3,
        "& .MuiOutlinedInput-root": { borderRadius: 3 },
        "& .MuiInputBase-input": { fontFamily: "Inter, Arial, sans-serif" },
      }}
    />
  );
};

export default SearchBar;
