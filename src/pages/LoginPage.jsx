import React from 'react';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Masuk ke Akun</h2>
        
        <form>
          <Input 
            label="Email" 
            type="email" 
            placeholder="masukkan email kamu" 
          />
          
          <Input 
            label="Kata Sandi" 
            type="password" 
            placeholder="********" 
          />

          <div className="mt-6">
            <Button>Masuk Sekarang</Button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
  Belum punya akun? <Link to="/register" className="text-green-600 font-bold hover:underline">Daftar</Link>
</p>
      </div>
    </div>
  );
};

export default LoginPage;