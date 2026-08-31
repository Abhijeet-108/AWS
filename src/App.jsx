import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import EmployeePage from './pages/EmployeePage';

function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <EmployeePage />
      </main>
      <Footer />
    </>
  );
}

export default App;
