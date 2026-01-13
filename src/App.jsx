import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Events from './pages/Events';
import Auth from './pages/Auth';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import { Gallery, Team, About, Contact } from './pages/SecondaryPages';

function App() {
    return (
        <Routes>
            {/* Standalone Home Page (has its own Layout) */}
            <Route path="/" element={<Home />} />

            {/* Other Pages wrapped in MainLayout */}
            <Route element={<MainLayout />}>
                <Route path="/events" element={<Events />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/login" element={<Auth />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/team" element={<Team />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<div className="text-center py-20">Page Not Found</div>} />
            </Route>
        </Routes>
    );
}

export default App;
