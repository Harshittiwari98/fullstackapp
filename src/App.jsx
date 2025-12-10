import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Clients from './sections/Clients';
import Contact from './sections/Contact';
import Newsletter from './sections/Newsletter';
import AdminApp from './admin/AdminApp';

import './App.css';

const LandingPage = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Clients />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="font-sans text-gray-900 antialiased">
      <Toaster position="top-right" />

      <Routes>
        <Route
          path="/admin/*"
          element={<AdminApp />}
        />

        <Route path="/" element={<LandingPage />} />
      </Routes>
    </div>
  );
}

export default App;
