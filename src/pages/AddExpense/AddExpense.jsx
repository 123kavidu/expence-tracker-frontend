import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import axios from 'axios';

export default function AddExpense() {

  const [reason, setReason] = useState('');
  const [amount, setAmount] = useState('');
  const [expenseDate, setExpenseDate] = useState('');
  const [billImage, setBillImage] = useState(null);

  const handleSubmit = async () => {

    const formData = new FormData();
    formData.append('reason', reason);
    formData.append('amount', amount);
    formData.append('expense_date', expenseDate);
    formData.append('bill_image', billImage);

    try {
      const token = localStorage.getItem('token');

      await axios.post(
        'http://localhost:3000/api/expenses',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      alert('Expense added successfully');

      
      setReason('');
      setAmount('');
      setExpenseDate('');
      setBillImage(null);

    } catch (error) {
      console.error(error);
      alert('Failed to add expense');
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="90vh"
      bgcolor="#f5f5f5"
      p={3}
    >
      <Box
        bgcolor="white"
        p={4}
        borderRadius={3}
        boxShadow={3}
        width={400}
      >
        <Typography variant="h5" textAlign="center" mb={3}>
          Add Expense
        </Typography>

        <TextField
          label="Reason"
          fullWidth
          margin="normal"
          value={reason}
          onChange={(val) => setReason(val.target.value)}
          required
        />

        <TextField
          label="Amount"
          type="number"
          fullWidth
          margin="normal"
          value={amount}
          onChange={(val) => setAmount(val.target.value)}
          required
        />

        <TextField
          type="date"
          fullWidth
          margin="normal"
          value={expenseDate}
          onChange={(val) => setExpenseDate(val.target.value)}
          InputLabelProps={{ shrink: true }}
          required
        />

        <Button
          variant="outlined"
          component="label"
          fullWidth
          sx={{ mt: 2 }}
        >
          Upload Bill Image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(val) => setBillImage(val.target.files[0])}
          />
        </Button>

        {billImage && (
          <Typography variant="body2" mt={1}>
            Selected: {billImage.name}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleSubmit}
        >
          Save Expense
        </Button>
      </Box>
    </Box>
  );
}
