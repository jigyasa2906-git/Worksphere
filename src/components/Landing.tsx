import React, { useEffect, useState, useRef } from 'react';

interface LandingProps {
  onNavigate?: (page: string) => void;
}

export function Landing({ onNavigate }: LandingProps) {
  const images = [
    // Team in a conference / meeting
    'https://images.unsplash.com/photo-1551817958-20204f19f2f8?auto=format&fit=crop&w=1600&q=80',
    // Collaborative office work
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
    // People discussing around laptop
    'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1600&q=80',
    // Team planning session
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80',
  ];

  const [index, setIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  // Preload images
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    // rotate every 2500ms (2.5s)
    intervalRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 2500);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="relative rounded-xl overflow-hidden shadow-sm">
      <div className="relative w-full h-96">
        {images.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(5,10,25,0.45), rgba(5,10,25,0.2)), url('${src}')`,
            }}
            aria-hidden={i !== index}
          />
        ))}

        {/* decorative SVG graphics */}
        <svg className="absolute left-6 top-6 w-36 h-36 opacity-30" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#g1)" />
        </svg>

        <svg className="absolute right-6 bottom-6 w-48 h-48 opacity-20 rotate-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="180" height="180" rx="20" fill="#34d399" />
        </svg>

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-5xl mx-auto px-6 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow">Collaborate. Learn. Grow.</h1>
            <p className="mt-4 text-lg max-w-2xl text-white/90">A unified place for students, employees and companies to connect, share ideas and build better teams.</p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => onNavigate?.('feed')}
                className="px-5 py-2 bg-white text-slate-800 rounded-md shadow-md hover:opacity-95 transition"
              >
                Explore Feed
              </button>
              <button
                onClick={() => onNavigate?.('profile')}
                className="px-5 py-2 border border-white text-white rounded-md hover:bg-white/10 transition"
              >
                My Profile
              </button>
            </div>
          </div>
        </div>

        {/* pagination dots */}
        <div className="absolute left-6 bottom-6 flex items-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-white' : 'bg-white/50'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto text-slate-700">
          <h3 className="font-semibold text-lg">Why Worksphere?</h3>
          <p className="mt-2 text-sm">Share updates, find opportunities, and collaborate across learning and work — all in one place.</p>
        </div>
      </div>
    </div>
  );
}

export default Landing;
