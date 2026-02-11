import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from '../pages/Login/Login'
import Register from '../pages/Register/Register'
import HomePage from '../pages/HomePage/HomePage'
import AddExpense from '../pages/AddExpense/AddExpense'

function App() {
 

  return (
    <div>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/home' element={<HomePage/>}></Route>
         <Route path='/addexpense' element={<AddExpense/>}></Route>
      </Routes>
    </div>
  )
}

export default App
