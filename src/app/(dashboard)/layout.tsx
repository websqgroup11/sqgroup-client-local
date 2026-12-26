import { Providers } from "../providers/query-provider"

export const metadata = {
  title: 'SQ Group',
  description: 'Total Power Solution',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
         <Providers>
            {children}
         </Providers>
      </body>
    </html>
  )
}
