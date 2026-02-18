import { Link } from 'react-router-dom';
import React from 'react';
// Kita panggil "cetakan" kotak input dan tombol yang sudah ada di folder atoms
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';

const RegisterPage = () => {
  return (
    // 'min-h-screen' membuat warna background memenuhi seluruh layar
    // 'bg-gray-50' memberikan warna abu-abu sangat muda agar terlihat bersih
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      
      {/* Ini adalah kotak putih utama (card) di tengah layar */}
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Pendaftaran Akun</h2>
        <p className="text-center text-gray-500 mb-6 text-sm">Yuk, bergabung bersama VideoBelajar!</p>
        
        <form className="flex flex-col">
          {/* Sesuai instruksi tugas, kita butuh Nama, Email, No.HP, dan Sandi */}
          <Input label="Nama Lengkap" type="text" placeholder="Masukkan nama lengkap kamu" />
          <Input label="Email" type="email" placeholder="contoh@mail.com" />
          <Input label="No. HP" type="tel" placeholder="08123456789" />
          <Input label="Kata Sandi" type="password" placeholder="********" />
          
          {/* Tombol pendaftaran */}
          <div className="mt-6">
            <Button variant="primary">Daftar Sekarang</Button>
          </div>
          
          {/* Link untuk kembali ke halaman login */}
          <p className="text-center text-sm text-gray-600 mt-6">
  Sudah punya akun? <Link to="/login" className="text-green-600 font-bold hover:underline">Masuk</Link>
</p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;