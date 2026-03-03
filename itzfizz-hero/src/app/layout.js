import './globals.css'

export const metadata = {
  title: 'ITZFIZZ',
  description: 'Scroll-driven hero animation',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}