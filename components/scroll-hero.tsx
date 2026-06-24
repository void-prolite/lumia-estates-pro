'use client'

import { useEffect, useRef } from 'react'

const FRAME_COUNT = 193  // update this to match actual extracted frame count

export default function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const currentIndexRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Cover-fit draw: fills the canvas like object-fit: cover
    const drawFrame = (img: HTMLImageElement) => {
      if (!img || !img.naturalWidth || !img.naturalHeight) return;
      try {
        const cw = canvas.width
        const ch = canvas.height
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
        const sw = img.naturalWidth * scale
        const sh = img.naturalHeight * scale
        ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh)
      } catch (err) {
        console.error("Failed to draw frame", err)
      }
    }

    // Size canvas to viewport — redraw current frame after resize
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const f = framesRef.current[currentIndexRef.current]
      if (f?.complete && f.naturalWidth > 0) drawFrame(f)
    }
    resize()
    window.addEventListener('resize', resize)

    // Preload all frames. Show frame 0 the moment it arrives.
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const actualFrameCount = isMobile ? 1 : FRAME_COUNT
    const frames: HTMLImageElement[] = new Array(actualFrameCount)
    framesRef.current = frames
    let firstShown = false
    
    // Load first frame immediately
    const firstImg = new Image()
    firstImg.src = `/frames/frame_0001.webp`
    firstImg.onload = () => {
      frames[0] = firstImg
      firstShown = true
      canvas.style.opacity = '1'
      drawFrame(firstImg)
      
      // Stagger the loading of remaining frames so they don't block each other
      if (actualFrameCount > 1) {
        for (let i = 1; i < actualFrameCount; i++) {
          setTimeout(() => {
            const img = new Image()
            frames[i] = img
            img.src = `/frames/frame_${String(i + 1).padStart(4, '0')}.webp`
          }, 500 + i * 15) // Start after 500ms, stagger by 15ms
        }
      }
    }

    let targetIndex = 0
    let lastDrawnIndex = -1
    let raf: number

    const onScroll = () => {
      const { top } = container.getBoundingClientRect()
      const scrollable = container.offsetHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -top / scrollable)) : 0
      targetIndex = Math.round(progress * (actualFrameCount - 1))

      // Update overlay directly — no React re-renders in the scroll hot path
      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(Math.max(0, 1 - progress * 3))
      }
    }

    // rAF loop: draw whenever the target frame changes and that image is ready
    const tick = () => {
      if (targetIndex !== lastDrawnIndex) {
        if (frames[targetIndex]?.complete && frames[targetIndex]?.naturalWidth > 0) {
          currentIndexRef.current = targetIndex
          drawFrame(frames[targetIndex])
          lastDrawnIndex = targetIndex
        } else {
          // Find the closest loaded frame in the direction of scroll
          let bestFrame = lastDrawnIndex
          const step = targetIndex > lastDrawnIndex ? 1 : -1
          for (let i = lastDrawnIndex + step; i !== targetIndex + step; i += step) {
            if (frames[i]?.complete && frames[i]?.naturalWidth > 0) {
              bestFrame = i
            }
          }
          if (bestFrame !== lastDrawnIndex) {
            currentIndexRef.current = bestFrame
            drawFrame(frames[bestFrame])
            lastDrawnIndex = bestFrame
          }
        }
      }
      raf = requestAnimationFrame(tick)
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReduced) {
      window.addEventListener('scroll', onScroll, { passive: true })
      raf = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative h-[100vh] md:h-[300vh]">
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden">

        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            opacity: 0,
            transition: 'opacity 400ms ease',
          }}
        />

        {/* Cinematic gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(12,10,9,0.25) 0%, rgba(12,10,9,0.05) 40%, rgba(12,10,9,0.6) 100%)',
        }} />

        {/* Hero text — fades out as scroll progresses */}
        <div
          ref={overlayRef}
          style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}
        >
          <p style={{ fontFamily: 'var(--font-jost)', color: '#CA8A04', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 500, letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '24px', animation: 'fadeInUp 1.2s 0.3s both' }}>
            Lumia
          </p>
          <h1 style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic', fontSize: 'clamp(3.5rem, 10vw, 9rem)', lineHeight: 0.9, fontWeight: 300, color: '#FAFAF9', textAlign: 'center', animation: 'fadeInUp 1.4s 0.5s both' }}>
            Estates
          </h1>
          <p style={{ fontFamily: 'var(--font-jost)', fontWeight: 300, fontSize: '13px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(250,250,249,0.65)', marginTop: '32px', animation: 'fadeInUp 1s 0.9s both' }}>
            Malibu, California
          </p>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', animation: 'fadeIn 0.8s 1.6s both', pointerEvents: 'none' }}>
          <p style={{ fontFamily: 'var(--font-jost)', fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(250,250,249,0.4)' }}>
            Scroll to explore
          </p>
          <div style={{ width: '1px', height: '48px', background: 'rgba(250,250,249,0.15)', overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, width: '100%', height: '40%', background: 'rgba(250,250,249,0.6)', animation: 'scrollLine 1.4s linear infinite' }} />
          </div>
        </div>

      </div>
    </div>
  )
}
