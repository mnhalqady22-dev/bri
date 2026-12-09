export const metadata = {
  title: "Bridgex B2B",
  description: "Your B2B pipeline, built and run by experts",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
