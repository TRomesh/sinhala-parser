import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
// I will copy the logo later. For now, I'll assume it's in the assets folder.
import SPlogo from '../../assets/images/logo.png';

const NavigationBar = () => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <img src={SPlogo} alt="logo" style={{ width: 40, height: 50, marginRight: 10 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Sinhala Parser
            </Link>
          </Typography>
          <Button color="inherit" component={Link} to="/about">
            About SP
          </Button>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ p: 3 }}>
        <Outlet />
      </Box>
    </>
  );
};

export default NavigationBar;
