import "./globals.css";

export const metadata = {
  title: "Cátedra UNESCO · REDEC Cuba",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
