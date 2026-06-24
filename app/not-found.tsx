import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function NotFound() {
  return (
    <main className="flex flex-col min-h-screen bg-[#0C0A09] text-[#FAFAF9]">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-32 mt-20">
        <p className="text-[#CA8A04] text-[12px] tracking-[0.4em] uppercase mb-6" style={{ fontFamily: 'var(--font-jost)' }}>
          404 Error
        </p>
        <h1 className="text-[clamp(3rem,8vw,7rem)] font-light leading-[1.1] mb-8 text-white/90" style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic' }}>
          Lost at<br />sea
        </h1>
        <p className="max-w-md mx-auto text-white/50 text-sm leading-relaxed mb-12" style={{ fontFamily: 'var(--font-jost)', fontWeight: 300 }}>
          The wave you are looking for has already broken. This page does not exist or has been moved.
        </p>
        
        <Link href="/" className="px-8 py-4 rounded-full bg-[#CA8A04] text-[#0C0A09] text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#d4920a] hover:scale-105 hover:shadow-[0_0_15px_rgba(202,138,4,0.4)] transition-all duration-300">
          Return to Shore
        </Link>
      </div>

      <Footer />
    </main>
  )
}
