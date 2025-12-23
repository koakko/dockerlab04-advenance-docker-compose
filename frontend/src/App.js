import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import RegistrationLayout from './components/Layout/RegistrationLayout.js';
import UserList from './components/Users/UserList';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegistrationLayout />} />
        <Route path="/users" element={<UserList />} />
      </Routes>
    </Router>
  );
}

export default App;