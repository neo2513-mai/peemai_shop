// app/article/page.js
"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';

export default function ArticlePage() {
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // ดึงข้อมูลที่เก็บไว้ใน sessionStorage มาแสดง
    const data = sessionStorage.getItem('currentArticle');
    if (data) {
      setArticle(JSON.parse(data));
    }
  }, []);

  if (!article) return <div className="p-10 text-center">กำลังโหลดบทความ...</div>;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <article className="max-w-3xl mx-auto px-6 py-12">
        {/* หัวข้อบทความ */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          {article.title}
        </h1>

        {/* รูปภาพประกอบบทความ */}
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-auto rounded-2xl shadow-lg mb-8"
        />

        {/* เนื้อหาบทความทั้งหมด */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-loose whitespace-pre-line">
          {article.content}
        </div>

        {/* ปุ่มกลับหน้าหลัก */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <button 
            onClick={() => window.close()} 
            className="text-blue-700 font-bold hover:underline"
          >
            ← ปิดหน้าต่างนี้
          </button>
        </div>
      </article>
    </div>
  );
}