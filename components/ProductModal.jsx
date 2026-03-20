"use client";
import { useState } from 'react';

export default function ProductModal({ product, onClose }) {
  const [showQR, setShowQR] = useState(false); // State สำหรับเปิด/ปิด QR Code

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden relative shadow-2xl">
        
        {/* ปุ่มปิด Modal หลัก */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-2xl w-10 h-10 flex items-center justify-center bg-red-400 text-white hover:bg-red-500 rounded-full transition-colors z-10 shadow-lg"
        >
          &times;
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* ส่วนรูปภาพสินค้า */}
          <div className="h-72 md:h-full bg-gray-100">
            <img 
              src={product.collection || product.Image} 
              className="w-full h-full object-cover" 
              alt={product.name} 
            />
          </div>
          
          {/* ส่วนรายละเอียดสินค้า */}
          <div className="p-8 flex flex-col justify-center">
            
            <h2 className="text-2xl font-bold text-gray-800 leading-tight">{product.name}</h2>
                   
                       <div className="mt-4 text-sm leading-relaxed">
  <p className="text-gray-500 inline">
    {/* ตัดข้อความให้เหลือประมาณ 110 ตัวอักษรเพื่อให้แสดงผลสวยงามก่อน "อ่านเพิ่ม" */}
    {product.description && product.description.length > 110
      ? `${product.description.substring(0, 110)}...`
      : product.description}
  </p>
  
  {/* เงื่อนไขแสดงปุ่มอ่านเพิ่ม */}
  {product.description && product.description.length > 110 && (
    <button 
      onClick={() => {
        // เก็บข้อมูลลง sessionStorage เพื่อส่งไปหน้า /article
        sessionStorage.setItem('currentArticle', JSON.stringify({
          title: product.name,
          content: product.description,
          price: product.price,
          image: product.Image || product.collection
        }));
        // เปิดหน้า Tab ใหม่
        window.open('/article', '_blank');
      }}
      className="text-blue-600 hover:text-blue-800 font-bold ml-1 cursor-pointer transition-colors"
    >
      อ่านเพิ่ม
    </button>
  )}
</div>

            <p className="text-3xl font-black text-blue-600 my-6">฿{product.price}</p>
            
            {/* ปุ่มกดเพื่อดู QR Code */}
            <button 
              onClick={() => setShowQR(true)}
              className="bg-[#06C755] hover:bg-[#05b34c] text-white py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/LINE_logo.svg" className="w-5 h-5 invert" alt="line" />
              เพิ่มเพื่อนเพื่อสั่งซื้อ
            </button>
          </div>
        </div>

        {/* --- ส่วนที่เพิ่มมา: QR Code Overlay --- */}
        {showQR && (
          <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300">
            <button 
              onClick={() => setShowQR(false)} 
              className="absolute top-4 right-4 text-red-400 hover:text-black text-xl font-bold"
            >
              ← ย้อนกลับ
            </button>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">สแกน QR Code เพื่อเพิ่มเพื่อน</h3>
            <p className="text-sm text-gray-500 mb-6">บันทึกรูปหรือสแกนผ่านแอป LINE ได้เลยครับ</p>
            
            {/* ดึงรูปจาก public/line-qr.png */}
            <div className="bg-white p-4 border-2 border-green-500 rounded-3xl shadow-inner">
              <img 
                src="/line-mai.png" 
                alt="Line QR Code" 
                className="w-64 h-64 object-contain"
              />
            </div>
            
            <p className="mt-6 text-green-600 font-bold">Line ID: @peemai01_shop</p>
          </div>
        )}
      </div>
    </div>
  );
}