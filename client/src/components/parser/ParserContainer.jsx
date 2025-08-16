import React from 'react';
import ParserBox from './ParserBox';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import sinhala from '../../assets/images/sinhala.svg';
import json from '../../assets/images/json.svg';
import xml from '../../assets/images/xml.svg';

const ParserContainer = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <ParserBox />
        <Paper elevation={3} sx={{ p: 2, mt: 4, bgcolor: 'warning.light' }}>
          <Typography variant="h6" align="center">
            Tagging works better when grammar and orthography are correct
          </Typography>
          <Typography variant="h6" align="center">
            Computers make mistakes too!
          </Typography>
        </Paper>
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom>
            <b>Featured Sinhala Parser</b>
          </Typography>
        </Box>
        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item xs={12} sm={4} container direction="column" alignItems="center">
            <img src={json} alt="json logo" style={{ width: 100, height: 100 }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Sinhala Parser API supports JSON
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4} container direction="column" alignItems="center">
            <img src={xml} alt="xml logo" style={{ width: 100, height: 100 }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Sinhala Parser API supports XML
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4} container direction="column" alignItems="center">
            <img src={sinhala} alt="sinhala logo" style={{ width: 100, height: 100 }} />
            <Typography variant="h5" sx={{ mt: 2 }}>
              Sinhala Parser API supports Native Sinhala
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default ParserContainer;
