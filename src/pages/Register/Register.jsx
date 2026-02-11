import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  
 const handleRegister = async () => {
    try {
      const res = await axios.post(
        'http://localhost:3000/api/users/register',
        {
          username,
          email,
          password
        }
      );

      console.log(res.data);
      alert('User registered successfully');
      navigate('/login');

    } catch (error) {
      console.error(error);
      alert('Registration failed');
    }
  };

  return (
    <div>
      <Box display={'flex'} flexDirection={'column'} alignItems={'center'} justifyContent={'center'} minHeight="90vh" bgcolor={"#f5f5f5"} p={3}>
        <Box   p={4} bgcolor="white"  borderRadius={3} boxShadow={3} maxWidth={400}>
           <Typography variant='h5' textAlign={'center'} mb={4}>Register</Typography>
            <TextField id="outlined-basic"  label="Username" variant="outlined" fullWidth margin='normal' value={username} onChange={(val)=> setUsername(val.target.value)}/>
            <TextField id="outlined-basic"  label="Email" variant="outlined" fullWidth margin='normal' value={email} onChange={(val) => setEmail(val.target.value)}/>
            <TextField id="outlined-basic" type='password'  label="Password" variant="outlined" fullWidth margin='normal' value={password} onChange={(val) => setPassword(val.target.value)}/>
            <Button  variant="contained" fullWidth sx={{mt:2}} onClick={handleRegister}>Register</Button>
            <Typography
              mt={2}
              textAlign="center"
              sx={{ cursor: 'pointer', color: 'primary.main' }}
              onClick={() => navigate('/login')}
              >
              Already registered? Login here
            </Typography>
        </Box>
      </Box>
    </div>
  )
}
