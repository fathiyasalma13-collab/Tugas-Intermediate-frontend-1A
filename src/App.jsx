import React from 'react';
// Ini adalah komponen dari mesin yang baru kita install tadi
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Kita panggil semua halaman yang sudah kamu buat
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Alamat '/' (utama) akan menampilkan Homepage */}
        <Route path="/" element={<HomePage />} />
        
        {/* Alamat '/login' akan menampilkan halaman Masuk */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Alamat '/register' akan menampilkan halaman Daftar */}
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;