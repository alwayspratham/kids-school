import React from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Avatar,
  Grid 
} from '@mui/material';
import { 
  AccountBalance, 
  School, 
  MenuBook 
} from '@mui/icons-material';

const MainSection = () => {
  const features = [
    {
      icon: <AccountBalance sx={{ color: '#fff' }} />,
      text: "Donec quam felis, ultricies nec, pellentesque eu, pretium quis sem. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Donec quam felis, ultricies nec, pellentesque eu."
    },
    {
      icon: <School sx={{ color: '#fff' }} />,
      text: "In enim justo, rhoncus ut, imperdiet a, In enim justo, rhoncus ut, imperdiet a, Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Donec quam felis, ultricies nec."
    },
    {
      icon: <MenuBook sx={{ color: '#fff' }} />,
      text: "Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Donec quam felis, ultricies nec, pellentesque eu. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem."
    }
  ];

  const gridItems = [
    {
      image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/bright-class-room-img2.jpg",
      title: "Multi-Media Rooms"
    },
    {
      image: "https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/bright-class-room-img3.jpg",
      title: "Colorful Reading Books"
    }
  ];

  return (
    <Box component="main" sx={{ bgcolor: 'background.paper' }}>
      {/* 1. Main Feature Image */}
      <Box 
        component="img"
        src="https://pallikoodam.wpenginepowered.com/wp-content/uploads/2019/09/bright-class-room-img.jpg"
        alt="Bright Classroom"
        sx={{
          width: "100%",
          height: 200,
          borderRadius: 2,
          boxShadow: 3,
          mb: 4
        }}
      />

      {/* 2. Title */}
      <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700, color: '#333' }}>
        Bright Classroom
      </Typography>

      {/* 3. Description Paragraphs */}
      <Typography variant="body1" sx={{ 
          mb: 2, 
          color: 'text.secondary', 
          lineHeight: 1.8, 
          width: 820,
          height: 120, 
        }}>
        Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. 
        Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Cum sociis 
        natoque penatibus et magnis dis parturient donec quam felis, ultricies nec.
      </Typography>

      <Typography variant="body2" sx={{ 
          mb: 2, 
          color: 'text.disabled', 
          fontStyle: 'italic',
          width: 820,
          height: 100, 
        }}>
        In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Sed fringilla 
        mauris sit amet nibh. Donec sodales sagittis magna. Donec quam felis, ultricies 
        nec, pellentesque eu.
      </Typography>

      {/* 4. Feature List */}
      <List sx={{ width: 820, height: 190 }}> {/* Added margin bottom to prevent overlap with images */}
        {features.map((item, index) => (
          <ListItem key={index} alignItems="flex-start" sx={{ px: 0, mb: 2 }}>
            <ListItemIcon sx={{ minWidth: 56 }}>
              <Avatar sx={{ bgcolor: '#ff5722', width: 45, height: 45 }}>
                {item.icon}
              </Avatar>
            </ListItemIcon>
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{ 
                variant: 'body2', 
                color: 'text.primary',
                sx: { lineHeight: 1 } 
              }} 
            />
          </ListItem>
        ))}
      </List>

      {/* 5. Image Grid Section */}
      <Grid container spacing={2} sx={{ width: 800, mt: 5 }}>
        {gridItems.map((item, index) => (
          <Grid item xs={6} key={index}>
            <Box>
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 1,
                  display: 'block',
                  mb: 1
                }}
              />
              <Typography 
                variant="subtitle2" 
                sx={{ fontWeight: 700, color: '#333', fontSize: '0.8rem' }}
              >
                {item.title}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MainSection;