import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  MenuItem,
  Typography,
  Container,
} from "@mui/material";

function Alumniform() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    birth_date: "",
    department: "",
    degree: "",
    occupation: "Airline Pilot",
    phone: "",
    email: "",
  });

  const occupations = [
    "Airline Pilot",
    "Broadcast Journalist",
    "Nuclear Engineer",
    "SEO Specialist",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Alumni Data:", formData);
  };

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h3" component="h2" sx={{ fontWeight: "bold", mb: 1 }}>
          Alumni Registration
        </Typography>
        <Box sx={{ width: 60, height: 3, bgcolor: "primary.main", mx: "auto" }} />
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: { xs: 3, md: 6 },
          bgcolor: "#fdfdfd",
          borderRadius: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        }}
      >
        <Grid container spacing={3}>
          {/* First Name */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              required
              placeholder="First Name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
            />
          </Grid>

          {/* Last Name */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              required
              placeholder="Last Name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
            />
          </Grid>

          {/* Date of Birth */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="date"
              name="birth_date"
              label="Date of Birth"
              InputLabelProps={{ shrink: true }}
              value={formData.birth_date}
              onChange={handleChange}
            />
          </Grid>

          {/* Department */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Department Studied"
              name="department"
              value={formData.department}
              onChange={handleChange}
            />
          </Grid>

          {/* Degree */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Completed Degree"
              name="degree"
              value={formData.degree}
              onChange={handleChange}
            />
          </Grid>

          {/* Occupation Dropdown */}
          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Current Occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
            >
              {occupations.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Phone */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="tel"
              placeholder="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              required
              type="email"
              placeholder="Mail Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12} sx={{ textAlign: "center", mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                px: 6,
                py: 1.5,
                borderRadius: "50px",
                textTransform: "uppercase",
                fontWeight: "bold",
                boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)",
              }}
            >
              Submit Now
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default Alumniform;