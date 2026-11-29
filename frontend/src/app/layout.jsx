import localFont from 'next/font/local';
import '../index.css';
import '../domain.css';
import '../studio.css';

const bodyFont=localFont({src:'../../public/fonts/inter-variable.ttf',weight:'100 900',variable:'--font-body',display:'swap'});

const title = 'Vinodh Kumar R | Freelance Web, App & AI Developer';
const description = 'Freelance websites, web apps, and AI solutions by Vinodh Kumar R. Explore projects, book career guidance on Topmate, and learn through guest lectures and Udemy.';
export const metadata = {
  metadataBase: new URL('https://vinodhkumar.netlify.app'),
  title, description,
  alternates: { canonical: '/' },
  icons: { icon: '/vk-favicon.svg', apple: '/logo192.png' },
  openGraph: { title, description, url: '/', type: 'website', images: ['/vinodh-share-preview.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/vinodh-share-preview.png'] },
};
export default function RootLayout({ children }) {
  return <html lang="en" data-theme="light" className={bodyFont.variable}><body>{children}</body></html>;
}
