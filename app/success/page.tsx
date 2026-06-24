'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/navbar'

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="flex-1 flex flex-col items-center justify-center py-16 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }} 
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-8 h-px mx-auto mb-12" style={{ background: '#CA8A04' }} />
            
            <h1 
              className="text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.2] mb-8" 
              style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic' }}
            >
              Well that was an awesome experience wasn't it :)?
            </h1>
            
            <p 
              className="text-xl md:text-2xl text-white/80 font-light mb-12"
              style={{ fontFamily: 'var(--font-jost)' }}
            >
              This can be yours! Contact us at:
            </p>
            
            <a 
              href="mailto:void.prolite@gmail.com"
              className="inline-block text-[clamp(1.5rem,3vw,2.5rem)] text-[#CA8A04] hover:text-[#d4920a] hover:scale-105 transition-all duration-300"
              style={{ fontFamily: 'var(--font-bodoni)' }}
            >
              void.prolite@gmail.com
            </a>
            
            <div className="mt-12 md:mt-20">
              <a 
                href="/"
                className="inline-block px-8 py-4 rounded-full border border-white/20 text-sm tracking-[0.2em] uppercase hover:bg-white/10 transition-colors duration-300"
                style={{ fontFamily: 'var(--font-jost)' }}
              >
                Back to Home
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
