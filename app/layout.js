import './globals.css';

export const metadata = {
  title: 'Siti Mariani binti Azha | UI/UX & Interactive Multimedia',
  description:
    'Final-year B.CS (Graphic Technology & Multimedia) student at UMPSA. UI/UX, interactive multimedia, business and systems analysis. Seeking internship 22 Feb to 7 Aug 2027.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=DM+Sans:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
