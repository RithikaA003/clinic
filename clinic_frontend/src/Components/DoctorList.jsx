import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'

function DoctorList({token}) {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8000/api/doctors/')
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (

  <div className="doctor-list-container">
    <h2>Doctors</h2>
    {doctors.map((doc) => (
      <div className="doctor-card" key={doc.id}>
        <div className="doctor-info">
          <div className="doctor-name"> {doc.name}</div>
          <div className="doctor-specialty">{doc.speciality}</div>
        </div>
        <div className="doctor-actions">
          <button onClick={() => navigate(`/book/${doc.id}`)}>
            Book Appointment
          </button>
        </div>
      </div>
    ))}
  </div>
);
  
}

export default DoctorList;
