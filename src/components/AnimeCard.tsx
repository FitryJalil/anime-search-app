import React from "react";
import { Card, CardMedia, CardContent, Typography, Chip, Box } from "@mui/material";

interface AnimeCardProps {
  title: string;
  imageUrl: string;
  synopsis: string | null;
  rating: string | null;
  onClick: () => void;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ title, imageUrl, synopsis, rating, onClick }) => {
  const safeSynopsis = synopsis || "No synopsis available.";
  const safeRating = rating || "N/A";

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: "pointer",
        borderRadius: 3,
        overflow: "hidden",
        position: "relative",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "scale(1.05)",
          boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
        },
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <CardMedia
        component="img"
        height="250"
        image={imageUrl}
        alt={title}
        sx={{ objectFit: "cover" }}
      />

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        {/* Title on top */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "0.95rem", sm: "1rem" },
            lineHeight: 1.2,
            mb: 0.5,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2, // show up to 2 lines of title
            WebkitBoxOrient: "vertical",
          }}
          title={title}
        >
          {title}
        </Typography>

        {/* Rating below the title */}
        <Chip
          label={safeRating}
          color={safeRating.includes("R") ? "error" : "primary"}
          size="small"
          sx={{ fontWeight: "bold", mb: 1 }}
        />

        {/* Synopsis */}
        <Typography
          variant="body2"
          sx={{
            color: "rgba(255,255,255,0.8)",
            fontSize: { xs: "0.75rem", sm: "0.85rem" },
          }}
        >
          {safeSynopsis.length > 100 ? safeSynopsis.slice(0, 97) + "..." : safeSynopsis}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default AnimeCard;
