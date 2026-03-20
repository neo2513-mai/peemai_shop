"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar'; // Import Navbar ที่สร้างใหม่
import ProductModal from '@/components/ProductModal';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://script.google.com/macros/s/AKfycbz1jw4nkWJhsKqbRG2WMNdl31OBb59vXIvJNkrIdTLVwsksmRfvVjHOSQgzlZVGgtlo/exec";

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(API_URL);
        const result = await res.json();
        
        if (Array.isArray(result)) {
          setProducts(result);
        } else if (result && typeof result === 'object') {
          const arrayKey = Object.keys(result).find(key => Array.isArray(result[key]));
          if (arrayKey) setProducts(result[arrayKey]);
          else setError("ไม่พบรายการข้อมูลสินค้า");
        } else {
          setError("รูปแบบข้อมูลไม่ถูกต้อง");
        }
      } catch (err) {
        setError("การเชื่อมต่อล้มเหลว");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar /> {/* เรียกใช้ Navbar ที่นี่ */}

      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center my-10">
               <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
                    <span className="text-red-600 animate-pulse">New</span>  Product Catalog
               </h1>
          <p className="text-gray-600">กางเกงสแล็กคุณภาพดี เลือกชมสินค้าด้านล่าง</p>
        </header>
        
        {loading && <div className="text-center p-20">กำลังโหลดสินค้า...</div>}
        {error && <div className="text-center p-20 text-red-500">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.length > 0 && products.map((item, index) => (
            <div key={index} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden aspect-[3/4]">
                <img 
                  src={item.Image || 'https://via.placeholder.com/400x500'} 
                  alt={item.name} 
                  className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
                  onClick={() => setSelectedProduct(item)}
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-lg line-clamp-1">{item.name || 'ไม่มีชื่อสินค้า'}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-2xl font-bold text-blue-600">฿{item.price}</span>
                  <button 
                    onClick={() => setSelectedProduct(item)}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    รายละเอียด
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20 text-gray-400">ยังไม่มีสินค้าในขณะนี้</div>
        )}
      </main>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}