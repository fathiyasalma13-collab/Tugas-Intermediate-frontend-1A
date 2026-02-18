import React from 'react';
import Button from '../components/atoms/Button';

import gambar1 from './gambar 1.png';
import gambar2 from './gambar 2.png';
import gambar3 from './gambar 3.png';
import bgHero from './bg.png';

const courses = [
  { 
    id: 1, 
    title: "Belajar UI/UX Design dengan Figma", 
    mentor: "Aris Setiawan", 
    price: "Rp 150.000", 
    rating: "4.8",
    image: gambar1
  },
  { 
    id: 2, 
    title: "Mastering React JS untuk Pemula", 
    mentor: "Hafizh", 
    price: "Rp 250.000", 
    rating: "4.9",
    image: gambar2
  },
  { 
    id: 3, 
    title: "Manajemen Bisnis Modern", 
    mentor: "Fathiya", 
    price: "Rp 100.000", 
    rating: "4.7",
    image: gambar3
  },
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="bg-white shadow-sm py-4 px-8 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-xl font-bold text-green-600">VideoBelajar</h1>
        <div className="flex gap-6 items-center">
          <span className="text-sm font-medium text-gray-600 cursor-pointer">Kategori</span>
          <div className="w-20">
            <Button variant="secondary">Profil</Button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
    

<header 
  className="relative w-full h-[400px] bg-cover bg-center overflow-hidden" 
  style={{ backgroundImage: `url(${bgHero})` }}
>
</header>

      {/* COURSE LIST */}
      <main className="p-8 md:px-20">
        <h3 className="text-2xl font-bold mb-8 text-gray-800">Koleksi Video Unggulan</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
             {/* Ini perintah untuk menampilkan gambar beneran */}
<img 
  src={course.image} 
  alt={course.title} 
  className="w-full h-44 object-cover" 
/>
              <div className="p-5">
                <h4 className="font-bold text-gray-900 leading-tight h-12">{course.title}</h4>
                
                {/* Info Mentor dengan Avatar */}
                <div className="flex items-center gap-2 mt-3 mb-5">
                  <div className="w-6 h-6 rounded-full bg-green-100"></div>
                  <p className="text-xs text-gray-500 font-medium">{course.mentor}</p>
                </div>

                {/* Rating dan Harga Sesuai Figma */}
                <div className="flex justify-between items-center border-t pt-4">
                  <span className="text-yellow-500 font-bold text-sm">⭐ {course.rating}</span>
                  <p className="text-green-600 font-extrabold text-lg">{course.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomePage;