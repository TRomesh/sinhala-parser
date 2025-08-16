import React from 'react';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import SPlogo from '../../assets/images/logo.png';
import SLIITlogo from '../../assets/images/sliit.png';

const AboutContainer = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Box>
          <Link to="/">
            <img src={SLIITlogo} alt="SLIIT logo" style={{ width: 120, height: 150, padding: 10 }} />
          </Link>
          <img src={SPlogo} alt="SP logo" style={{ width: 120, height: 150, padding: 10 }} />
        </Box>
        <Typography variant="h2" component="h1" gutterBottom>
          Sinhala Parser
        </Typography>
        <Typography variant="body1" align="left" sx={{ mt: 2 }}>
          Sinhala parser mainly focuses on creating a parser which can identify Sinhala sentences and create a parsed tree, a classification for each and every word that consists in the sentence passed as the input for the parser. In the process of achieving this particular goal, Scikit learn library plays the main role since the project uses this library parts of speech tagging. Programming language used with this particular library is Python. Choice of the language with the library is good combination since Python can be used to achieve hectic tasks in simpler approaches. Python tends to be the top choice in machine learning. Therefore Python was a obvious choice for this project. End result would be to create a product out the parser. The functionality of this parser can be exposed as an API for any client program to consume. In this project the scope has been setup to create a web client which consumes the API exposed. Therefore the web client will display the classification of a given Sinhala sentence as well as the parsed tree structure of the given sentence,which will look similar to given below diagram.
        </Typography>
      </Box>
    </Container>
  );
};

export default AboutContainer;
