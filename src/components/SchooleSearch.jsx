import React from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

function SchoolSearch() {
  return (
    <Box
      sx={{
        py: 8,
        px: 2,
        textAlign: "center",
        bgcolor: "#f5f5f5",
      }}
    >
      {/* Title */}
      <Typography variant="h4" sx={{ mb: 4 }}>
        Our Schools are the Right Fit for Your Child.. We are Near Your Place!
      </Typography>

      {/* Search Box */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField
          placeholder="Type Your Place"
          variant="outlined"
          size="medium"
        />

        <Button variant="contained">
          Search Here
        </Button>
      </Box>
    </Box>
  );
}

export default SchoolSearch;