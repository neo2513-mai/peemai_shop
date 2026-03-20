import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// แก้ไขส่วน metadata ตรงนี้ครับ
export const metadata = {
  title: "Peemai Store - ร้านขายสินค้าคุณภาพ",
  description: "ขายสินค้าและจัดหาตามสั่ง... สั่งหรือซื้อได้ที่ https://peemai-store.vercel.app",
  verification: {
    google: "oX2DxNHUDVlIBgvxNSOKgZEO3mDz_4V3u4QuQl9MptY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th"> {/* เปลี่ยนเป็น th เพื่อบอก Google ว่าเป็นเว็บภาษาไทย */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}