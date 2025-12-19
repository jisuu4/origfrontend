import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// ----------------------------------------------------------------------
// FIX: ADD THE '.jsx' FILE EXTENSION TO ALL LOCAL IMPORTS
// ----------------------------------------------------------------------
   // Note: If the file is 'Aboutus.jsx', use Aboutus here.
import Add from './pages/Add.jsx';
import Adminhome from './pages/Adminhome.jsx';
import Login from './pages/Login.jsx';
import About from './pages/About.jsx';
import Show from './pages/Show.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Profile from './pages/Profile.jsx';
import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import Borrow from './pages/Borrow.jsx';
// ----------------------------------------------------------------------


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} /> 
                
                {/* IMPORTANT: Ensure component name in element={} 
                   matches the name you imported (e.g., Aboutus, not About).
                   Based on your last routing setup, let's use the full names.
                */}
            
                <Route path="/add" element={<Add />} />
                <Route path="/adminhome" element={<Adminhome />} />
                <Route path="/login" element={<Login />} />
                <Route path='/about' element={<About />} />
                <Route path="/show" element={<Show />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/borrow" element={<Borrow />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;