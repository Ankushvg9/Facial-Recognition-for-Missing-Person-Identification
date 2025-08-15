import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Components
import Navbar from './components/navbar/Navbar';
import Hero from './components/Hero/Hero';
import Formmissing from './components/missing form/Formmissing';
import Missing_persons from './components/missing_list/Missing_persons';
import MissingList from './components/find_loc/MissingList';
import ScrollToTop from './ScrollToTop'; // New component

function App() {
  return (
    <main className="min-h-screen font-sans bg-gray-50">
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/Formmissing" element={<Formmissing />} />
          <Route path="/Missingpeople" element={<Missing_persons />} />
          <Route path="/locations" element={<MissingList />} />
          <Route path="*" element={
            <div className="text-center py-20 text-3xl font-semibold text-red-600">
              404 - Page Not Found
            </div>
          } />
        </Routes>
      </Router>
    </main>
  );
}

export default App;
