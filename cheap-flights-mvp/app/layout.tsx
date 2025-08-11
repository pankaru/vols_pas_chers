
export const metadata = { title: "Voos Baratos — MVP", description: "Buscador simples com mock/real" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body style={{ fontFamily:"Inter, Arial, sans-serif", margin:0 }}>
        {children}
      </body>
    </html>
  );
}
