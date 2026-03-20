"use client";
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLineModalOpen, setIsLineModalOpen] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src="/logoslak.png" alt="Logo" className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-blue-500 object-contain" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="flex flex-col">
                <span className="text-violet-900 text-xl md:text-lg font-bold leading-tight">peemai-shop 
                    <p className="text-blue-900 font-light text-l md:text-sm" >โทร.0946702121</p></span>
                <span className="text-[10px] md:text-xs text-gray-500 hidden sm:block">รับรองสินค้า ตรงปก...แน่นอน</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <a href="tel:0946702121" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 transition-colors group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700">094-670-2121</span>
              </a>

              <a href="https://m.me/@khedkhean" target="_blank" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.9 1.15 5.5 3.12 7.37V22l2.82-1.55c1.27.35 2.62.55 4.06.55 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm1.31 12.5l-2.45-2.61-4.78 2.61 5.26-5.59 2.45 2.61 4.78-2.61-5.26 5.59z"/>
                </svg>
                <span className="text-sm font-semibold text-gray-700">Messenger</span>
              </a>

              <button 
                onClick={() => setIsLineModalOpen(!isLineModalOpen)} 
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-sm flex items-center gap-2"
              >
                 <span>LINE</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 transition-all border border-red-200"
              >
                <span className="text-red-600 text-xs font-bold uppercase tracking-wider">
                  {isMenuOpen ? "ปิด" : "ติดต่อเรา...เปิด"}
                </span>
                <div className="text-red-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Content */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-3">
            <a href="tel:0946702121" className="flex items-center gap-3 p-3 rounded-xl bg-red-50 text-red-600 font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              โทร: 094-670-2121
            </a>
            <a href="https://m.me/@khedkhean" className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 text-blue-600 font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.9 1.15 5.5 3.12 7.37V22l2.82-1.55c1.27.35 2.62.55 4.06.55 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm1.31 12.5l-2.45-2.61-4.78 2.61 5.26-5.59 2.45 2.61 4.78-2.61-5.26 5.59z"/>
              </svg>
              Messenger
            </a>
            <div className="p-4 bg-green-50 rounded-xl text-center">
               <p className="text-green-600 text-xs font-bold mb-2 uppercase">Line QR Code</p>
               <img src="/line-mai.png" className="w-32 h-32 mx-auto" alt="Line QR" />
            </div>
          </div>
        )}

        {/* Simple Line Modal for Desktop */}
        {isLineModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4" onClick={() => setIsLineModalOpen(false)}>
            <div className="bg-white p-6 rounded-2xl max-w-xs w-full text-center" onClick={e => e.stopPropagation()}>
              <h3 className="font-bold mb-4">สแกน LINE ติดต่อเรา</h3>
              <img src="/line-mai.png" alt="Line QR" className="w-full h-auto mb-4" />
              <button onClick={() => setIsLineModalOpen(false)} className="text-gray-500 text-sm underline">ปิดหน้าต่าง</button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}