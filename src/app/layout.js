import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import ToastContainer from '@/components/ui/Toast';

export const metadata = {
  title: {
    default: 'OMAK Luxury Interiors | Premium Furniture & Interior Design',
    template: '%s | OMAK Luxury Interiors',
  },
  description: 'Discover curated luxury furniture and bespoke interior design services at OMAK Luxury Interiors. From premium sofas to custom wardrobes, we craft extraordinary living spaces. Visit our showroom in Osun State, Nigeria.',
  keywords: ['luxury furniture', 'interior design', 'OMAK', 'premium furniture Nigeria', 'custom furniture', 'living room furniture', 'bedroom furniture'],
  openGraph: {
    title: 'OMAK Luxury Interiors | Where Elegance Meets Craftsmanship',
    description: 'Curated luxury furniture and bespoke interior design services for discerning clients.',
    type: 'website',
    locale: 'en_NG',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <ToastContainer />
      </body>
    </html>
  );
}
