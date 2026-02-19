export const metadata = {
  title: "Arquitech • Powered by Orkio",
  description: "Plataforma SaaS para Implantação de Lojas em Shopping Centers."
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
