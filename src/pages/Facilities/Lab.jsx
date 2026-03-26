import Labmt from "../../components/Lab/Labmt";
import LabSidebar from "../../components/Lab/LabSidebar";
import LabMainsection from "../../components/Lab/LabMainsection";
import { Grid, Container, Box } from "@mui/material";
import Faq from "../../components/Facilities/Faq";
import Footer from "../../components/Footer";


function Lab(){
    return(
        <>
         <Labmt/>
        
      <Container maxWidth="lg">
         <Grid container spacing={2}>
            <Grid item lg={3} xs={12} md={3}>
            <Box sx={{ bgcolor: "#f5f5f5", p: 2 }}>
              <LabSidebar />
            </Box>
          </Grid>
                 <Grid item xs={12} md={9}>
            <Box sx={{ bgcolor: "#f5f5f5", p:1 }}>
              <LabMainsection />
            </Box>
          </Grid>
            
   
   

         </Grid>
         
      </Container>
        <Faq/>
        <Footer/>
        
        
        </>
       
       

           
        
    
        
        
    
    )
}
export default Lab;