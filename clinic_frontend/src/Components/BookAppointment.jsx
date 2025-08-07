import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../App.css';

function BookAppointment() {
  const { id } = useParams(); 
  const navigate = useNavigate();  

  const [patient_name, setName] = useState('');
  const [age, setAge] = useState('');
  const [appointment_date, setAppointmentDate] = useState('');

  const token = localStorage.getItem('token');

  const handleBooking = async () => {
    try {
      await axios.post('http://localhost:8000/api/appointments/create/', {
        patient_name,
        age,
        appointment_date,
        doctor: id,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Appointment booked!');
      navigate('/appointments'); 

    } catch (err) {
      const errors = err.response?.data;
      if (errors) {
        alert(Object.values(errors).join('\n'));
      } else {
        alert('Booking failed.');
      }
    }
  };

  return (
    <div className="appointment-form-container">
      <h2>Book Appointment</h2>

      <div className="form-group">
        <label>Patient Name</label>
        <input
          type="text"
          value={patient_name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter patient name"
        />
      </div>

      <div className="form-group">
        <label>Age</label>
        <input
          type="number"
          value={age}
          onChange={e => setAge(e.target.value)}
          placeholder="Enter age"
        />
      </div>

      <div className="form-group">
        <label>Appointment Date</label>
        <input
          type="date"
          value={appointment_date}
          onChange={e => setAppointmentDate(e.target.value)}
        />
      </div>

      <button className="submit-button" onClick={handleBooking}>
        Submit
      </button>
    </div>
  );
}

export default BookAppointment;
