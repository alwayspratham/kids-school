import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails 
} from '@mui/material';
import { AddCircleOutline, RemoveCircleOutline } from '@mui/icons-material';

const Faq = () => {
  const [expanded, setExpanded] = useState(0); // First one open by default

  const faqData = [
    {
      id: 0,
      question: "How and when do I register for courses?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      id: 1,
      question: "How can I become a teacher in PA?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
    {
      id: 2,
      question: "When i will recieve my diploma?",
      answer: "Cum sociis natoque penatibus et magnis dis parturient montes. nascetur ridiculus mus. Donec quam felis, ultricies nec."
    },
  ];

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box component="section" sx={{ py: 10, bgcolor: '#fff' , width:"100%"}}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          
          {/* Left Column - Image */}
         

          {/* Right Column - Accordion */}
          <Grid item xs={12} md={6}>
            <Typography 
              variant="h3" 
              sx={{ 
                fontSize: '36px', 
                fontWeight: 700, 
                mb: 4, 
                color: '#333' 
              }}
            >
              Frequently Asked Questions?
            </Typography>

            <Box>
              {faqData.map((item) => (
                <Accordion 
                  key={item.id}
                  expanded={expanded === item.id}
                  onChange={handleChange(item.id)}
                  elevation={0}
                  sx={{
                    borderBottom: '1px solid #eee',
                    '&:before': { display: 'none' }, // Removes MUI default divider
                    '&.Mui-expanded': { margin: 0 },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      expanded === item.id ? 
                      <RemoveCircleOutline sx={{ color: '#F39C12' }} /> : 
                      <AddCircleOutline sx={{ color: '#F39C12' }} />
                    }
                    sx={{ px: 0, py: 1 }}
                  >
                    <Typography 
                      sx={{ 
                        fontSize: '18px', 
                        fontWeight: 600,
                        color: expanded === item.id ? '#F39C12' : '#333',
                        transition: 'color 0.3s'
                      }}
                    >
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 0, pb: 3 }}>
                    <Typography sx={{ color: '#777', lineHeight: 1.7 }}>
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default Faq;