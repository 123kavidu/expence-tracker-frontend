
import React, { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        'http://localhost:3000/api/users/login',
        { 
          email, 
          password 
        }
      );

      // Save token
      localStorage.setItem('token', res.data.token);

      alert('Login successful');

      navigate('/home');

    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };


  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="90vh" bgcolor="#f5f5f5"p={3}>
      <Box p={4} bgcolor="white" borderRadius={3} boxShadow={3} maxWidth={400}>
        <Typography variant="h5" mb={3} textAlign="center">
          Login
        </Typography>

        <TextField label="Email" variant="outlined" fullWidth margin="normal" value={email} onChange={(val) => setEmail(val.target.value)}/>
        <TextField label="Password" type="password" variant="outlined" fullWidth margin="normal"  value={password} onChange={(e) => setPassword(e.target.value)}/>

        <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
          Login
        </Button>

         <Typography
          mt={2}
          textAlign="center"
          sx={{ cursor: 'pointer', color: 'primary.main' }}
          onClick={() => navigate('/register')}
        >
          Not registered? Create an account
        </Typography>
      </Box>
    </Box>
  );
}
