import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'WILKS STORE | تفاصيل تصنع أناقتك', description: 'اكتشفي قطعاً مختارة من الإكسسوارات المصنوعة بعناية.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
