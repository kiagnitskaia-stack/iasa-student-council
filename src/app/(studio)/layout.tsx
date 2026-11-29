// Каркас для Sanity Studio. Він окремий від каркаса сайту:
// у Studio немає нашої шапки, підвалу й стилів.

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
