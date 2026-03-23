import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/', // ตัวอย่างหน้าที่ไม่ต้องการให้คนค้นเจอ
    },
    sitemap: 'https://peemai-store.vercel.app/sitemap.xml',
  }
}