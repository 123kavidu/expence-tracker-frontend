import React, { useState } from 'react'
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



export default function HomePage() {

const [expenses, setExpenses] = useState([]);
const [searchDate, setSearchDate] = useState('');

const navigate = useNavigate();

function navi(){
  navigate('/addexpense')
}
 
const handleView = async () => {
    try {
      const token = localStorage.getItem('token');

      const res = await axios.get(
        'http://localhost:3000/api/expenses',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setExpenses(res.data);

    } catch (error) {
      alert('Failed to load expenses');
      console.error(error);
    }
  };
  
  const handleSearchByDate = async (date) => {
    try {
      const token = localStorage.getItem('token');

      const res = await axios.get(
        `http://localhost:3000/api/expenses/search/date?date=${date}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setExpenses(res.data);

    } catch (error) {
      alert('Search failed');
      console.error(error);
    }
  };

    const handleDateChange = (e) => {
    const date = e.target.value;
    setSearchDate(date);

    if (date) {
      handleSearchByDate(date);
    } 
  };

  return (
    <div>
   <Box>
     <Box display="flex" flexDirection="row" alignItems="center" justifyContent="space-between" gap={2} minHeight="10vh" bgcolor="#f5f5f5" p={3}>
      
       <TextField
          type="date"
          size="small"
          value={searchDate}
          onChange={handleDateChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon/>
              </InputAdornment>
            ),
          }}
        />

      <Button variant="contained" color="primary" onClick={navi}>
        Add Expences
      </Button>

      <Button variant="contained" color="secondary" onClick={handleView}>
        View Expences
      </Button>
    </Box>
    <Box
        mt={5}
        display="grid"
        gridTemplateColumns="repeat(auto-fill, minmax(250px, 1fr))"
        gap={2}
      >
        {expenses.map(expense => (
          <Card key={expense.id} elevation={3}>
            <CardContent>
              <Typography variant="h6">
                {expense.reason}
              </Typography>

              <Typography color="text.secondary">
                Amount: Rs. {expense.amount}
              </Typography>

              <Typography color="text.secondary">
                Date: {new Date(expense.expense_date).toLocaleDateString()}
              </Typography>

              {expense.bill_image && (
                <img
                  src={`http://localhost:3000${expense.bill_image}`}
                  alt="bill"
                  style={{
                    width: '100%',
                    height: 180,
                    objectFit: 'cover',
                    borderRadius: 8,
                    marginTop: 10
                  }}
                />
              )}
            </CardContent>
          </Card>
        ))}
      </Box>
   </Box>
   
       
    </div>
  )
}
