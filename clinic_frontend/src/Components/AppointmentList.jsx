import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function AppointmentList({ setToken }) {
  const [appointments, setAppointments] = useState([]);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8000/api/appointments/', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setAppointments(res.data))
    .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    if (setToken) setToken(null); 
    navigate('/');
  };

  return (
    <div className="appointment-list-container">
      <div className="header-section">
        <h2>Your Appointments</h2>
      </div>

      <div className="appointment-cards">
        {appointments.map(app => (
          <div key={app.id} className="appointment-card">
            <div className="appointment-info">
              <h3>{app.patient_name}</h3>
              <p>
                <strong>Date:</strong> {app.appointment_date}<br />
                <strong>Doctor ID:</strong> {app.doctor}
              </p>

            </div>
           
          </div>
          
        ))}
      </div>
      <button onClick={handleLogout} className="logout-button">Logout</button>

    </div>
  );
}

export default AppointmentList;
