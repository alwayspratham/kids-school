import React from 'react';
import { Box, Container, Paper } from '@mui/material';

const ContactMap = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 10 }}>
      <Paper 
        elevation={0} 
        sx={{ 
          borderRadius: '30px', 
          overflow: 'hidden', 
          height: '450px',
          border: '1px solid #eee' 
        }}
      >
        <iframe
          title="School Location"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src="https://maps.google.com/maps?q=London%20Eye,London,United%20Kingdom&t=m&z=15&ie=UTF8&iwloc=&output=embed"
        ></iframe>
      </Paper>
    </Container>
  );
};

export default ContactMap;