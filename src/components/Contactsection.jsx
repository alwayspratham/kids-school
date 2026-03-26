import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

function ContactSection() {
  return (
    <Box sx={{ py: 8, px: 2 }}>
      <Grid container spacing={4} alignItems="center">

        {/* LEFT SIDE */}
        <Grid item xs={12} md={4}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>

            {/* Location */}
            <Box>
              <Typography variant="h6">Our Location</Typography>
              <Typography variant="body2">
                71950 Bandar Sri Sendayan,
                <br />
                Negeri Sembilan, Malaysia.
              </Typography>
            </Box>

            {/* Phone */}
            <Box>
              <Typography variant="h6">Phone Number</Typography>
              <Typography variant="body2">(00) 123 456 7890</Typography>
              <Typography variant="body2">(00) 123 456 7892</Typography>
            </Box>

            {/* Email */}
            <Box>
              <Typography variant="h6">Email Address</Typography>
              <Typography variant="body2" sx={{ color: "orange" }}>
                support@domainname.com
              </Typography>
            </Box>

          </Box>
        </Grid>

        {/* RIGHT SIDE FORM */}
        <Grid item xs={12} md={8}>
          <Box
            sx={{
              p: 4,
              borderRadius: 4,
              bgcolor: "#f5f5f5",
              boxShadow: 3,
              backgroundImage: "url('/bg.jpg')", // optional
              backgroundSize: "cover",
            }}
          >
            <Grid container spacing={2}>

              <Grid item xs={12} md={6}>
                <TextField fullWidth placeholder="Name" />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField fullWidth placeholder="Mail Address" />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField select fullWidth placeholder="Your Location">
                  <MenuItem>Area</MenuItem>
                  <MenuItem>Location I</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField select fullWidth placeholder="Looking For">
                  <MenuItem>Job</MenuItem>
                  <MenuItem>Student</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  placeholder="Your Message"
                />
              </Grid>

              <Grid item xs={12} textAlign="center">
                <Button
                  variant="contained"
                  sx={{
                    px: 4,
                    py: 1,
                    borderRadius: "30px",
                    background:
                      "linear-gradient(45deg, purple, deeppink)",
                  }}
                >
                  Send Message
                </Button>
              </Grid>

            </Grid>
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
}

export default ContactSection;