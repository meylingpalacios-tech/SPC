
import "./globals.css";

export const metadata = {
  title: "Spikers Club",
  description: "Plataforma de gestión deportiva Spikers Club"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
