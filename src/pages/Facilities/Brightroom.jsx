import React from "react";
import Facilitiesmt from "../../components/Facilities/Facilitymt";
import StaticSidebar from "../../components/Facilities/Staticsidebar";
import Mainsection from "../../components/Facilities/Mainsection";
import Faq from "../../components/Facilities/Faq";
import { Grid, Container, Box } from "@mui/material";
import Footer from "../../components/Footer";

function Brightroom() {
  return (
    <Box sx={{ width:"100%"}}>
      {/* Top Section */}
      <Facilitiesmt />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          
          {/* LEFT: Sidebar */}
          <Grid item xs={12} md={4}>
              <Box sx={{ width: "300px", flexShrink: 0 }}>
    <StaticSidebar />
  </Box>

            
          </Grid>

          {/* RIGHT: Main Content */}
          <Grid item xs={12} md={12}>
             <Box sx={{ flex: 1, minWidth: 0 }}>
    <Mainsection />
  </Box>
          </Grid>

        </Grid>
        <Grid>
            
        </Grid>
       
      </Container>
      <Faq/>
      <Footer/>
    </Box>
    
  );
}

export default Brightroom;