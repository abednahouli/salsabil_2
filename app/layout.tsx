import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair'
})

export const metadata: Metadata = {
    title: 'Salsabil - Authentic Falafel & Shawarma in Berlin',
    description: 'Experience authentic Middle Eastern cuisine at Salsabil. Fresh falafel, delicious shawarma, and traditional flavors in the heart of Berlin.',
    keywords: ['falafel', 'shawarma', 'middle eastern', 'berlin', 'restaurant', 'halal', 'vegetarian'],
    openGraph: {
        title: 'Salsabil - Authentic Falafel & Shawarma in Berlin',
        description: 'Experience authentic Middle Eastern cuisine at Salsabil. Fresh falafel, delicious shawarma, and traditional flavors in the heart of Berlin.',
        images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=1200&h=630&fit=crop'],
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} ${playfair.variable}`} suppressHydrationWarning={true}>
                {children}
            </body>
        </html>
    )
}

