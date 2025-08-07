import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Components/Login';
import DoctorList from './Components/DoctorList';
import BookAppointment from './Components/BookAppointment';
import AppointmentList from './Components/AppointmentList';
import Register from './Components/Register';
import Logout from './Components/Logout';
function App() {
const [token, setToken] = useState(localStorage.getItem('token') || '');
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setToken={setToken} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/book/:id" element={<BookAppointment />} />
        <Route path="/appointments" element={<AppointmentList />} />
        <Route path="/logout" element={<Logout />} />

      </Routes>
    </BrowserRouter>    </>
  )
}

export default App
