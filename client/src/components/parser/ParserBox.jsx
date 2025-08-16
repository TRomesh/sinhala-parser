import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import axios from 'axios';
import ParserTreeBox from './ParserTree';
import ParserTags from './ParserTags';
import Grid from '@mui/material/Grid';

const validatebox = (textStatus) => {
  if (textStatus.length > 100) {
    return {
      error: '*sentence is too long',
    };
  } else if (textStatus === '') {
    return {
      error: '*sentence cannot be empty',
    };
  } else {
    for (let i = 0; i < textStatus.length; i++) {
      const res = textStatus.charCodeAt(i);
      if (!(res >= 3458 && res <= 3572)) {
        if (res !== 32) {
          return {
            error: '*cannot enter invalid characters',
          };
        }
      }
    }
    return true;
  }
};

const ParserBox = () => {
  const [textStatus, setTextStatus] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [taggedData, setTaggedData] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState('');

  const parse = async () => {
    const validation = validatebox(inputValue);
    if (validation.error) {
      setError(validation.error);
      return;
    }

    setError('');
    try {
      const response = await axios.get(`/api?data=${inputValue}`);
      setTaggedData(response.data);
      setShowResults(true);
      setInputValue('');
    } catch (err) {
      console.error(err);
      setError('An error occurred while parsing the sentence.');
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      parse();
    }
  };

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 2 }}>
        <TextField
          fullWidth
          error={!!error}
          helperText={error}
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKey}
          label="Please enter a meaningful sentence..."
          id="language"
        />
        <Button
          variant="contained"
          color="secondary"
          onClick={parse}
          sx={{ mt: 2, float: 'right' }}
        >
          Parse
        </Button>
      </Paper>
      {showResults && (
        <Box sx={{ mt: 4 }}>
          <Grid container spacing={2}>
            <Grid item xs={10}>
              <ParserTreeBox taggedData={taggedData} />
            </Grid>
            <Grid item xs={2}>
              <ParserTags />
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default ParserBox;
