export const metadata = {
  title: "Discover Our Products",
  description: "Product listing page with filters and sorting",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}