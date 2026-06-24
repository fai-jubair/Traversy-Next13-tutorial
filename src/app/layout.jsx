import "./globals.css";
import { Poppins } from 'next/font/google'
import Header from './components/Header'

const poppins = Poppins({
  weight: ['400', '700']
});

export const metadata = {
  title: "Traversy",
  description: "web dev tut and courses",
  Keywords: 'web dev, html, css, js',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={poppins.className}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className='container'>
          {children}
        </main>
      </body>
    </html>
  );
}
