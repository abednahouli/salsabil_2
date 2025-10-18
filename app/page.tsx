import { Suspense } from 'react'
import Hero from '@/components/Hero'
import Menu from '@/components/Menu'
import Gallery from '@/components/Gallery'
import ReservationForm from '@/components/ReservationForm'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
    return (
        <main className="min-h-screen">
            <Suspense fallback={<div>Loading...</div>}>
                <Hero />
                <Menu />
                <Gallery />
                <ReservationForm />
                <Contact />
                <Footer />
            </Suspense>
        </main>
    )
}

