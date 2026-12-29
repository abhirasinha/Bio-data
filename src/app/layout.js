import "./globals.css";

export const metadata = {
  title: "Abhiraj | Matrimonial Biodata",
  description: "Matrimonial biodata of Abhiraj",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
