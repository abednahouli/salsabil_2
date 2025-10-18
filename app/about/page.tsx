import { Suspense } from 'react'
import About from '@/components/About'
import Footer from '@/components/Footer'

export default function AboutPage() {
    return (
        <main className="min-h-screen">
            <Suspense fallback={<div>Loading...</div>}>
                <About />
                <Footer />
            </Suspense>
        </main>
    )
}

