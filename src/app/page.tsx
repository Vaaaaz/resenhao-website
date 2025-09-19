'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Star = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="absolute w-1 h-1 bg-orange-400 rounded-full twinkle"
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 1, 0] }}
    transition={{ duration: 2, repeat: Infinity, delay }}
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
  />
);

const Bat = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="absolute text-purple-800 text-2xl fly"
    initial={{ x: -100, y: 0 }}
    animate={{ x: '100vw', y: [0, -20, 10, -15, 0] }}
    transition={{ duration: 8, repeat: Infinity, delay, ease: 'linear' }}
    style={{ top: `${20 + Math.random() * 60}%` }}
  >
    🦇
  </motion.div>
);

const Pumpkin = ({ position, size = 'text-6xl' }: { position: string; size?: string }) => (
  <motion.div
    className={`absolute ${position} ${size} flicker`}
    animate={{ 
      filter: [
        'drop-shadow(0 0 10px #ff6b35)',
        'drop-shadow(0 0 20px #ff6b35)',
        'drop-shadow(0 0 10px #ff6b35)'
      ]
    }}
    transition={{ duration: 1.5, repeat: Infinity }}
  >
    🎃
  </motion.div>
);

const Fog = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-purple-900/20 to-transparent fog"
    initial={{ y: '100vh', opacity: 0.1 }}
    animate={{ y: '-100vh', opacity: [0.1, 0.3, 0] }}
    transition={{ duration: 15, repeat: Infinity, delay }}
  />
);

const SpiderWeb = ({ position }: { position: string }) => (
  <div className={`absolute ${position} text-orange-400 text-4xl opacity-60`}>
    🕸️
  </div>
);

export default function Home() {
  const [stars, setStars] = useState<number[]>([]);
  const [bats, setBats] = useState<number[]>([]);
  const [fogs, setFogs] = useState<number[]>([]);

  useEffect(() => {
    setStars(Array.from({ length: 50 }, (_, i) => i));
    setBats(Array.from({ length: 3 }, (_, i) => i));
    setFogs(Array.from({ length: 2 }, (_, i) => i));
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        {stars.map((star) => (
          <Star key={star} delay={star * 0.1} />
        ))}
        
        {bats.map((bat) => (
          <Bat key={bat} delay={bat * 2} />
        ))}
        
        {fogs.map((fog) => (
          <Fog key={fog} delay={fog * 5} />
        ))}
      </div>

      <Pumpkin position="top-10 left-10" size="text-4xl" />
      <Pumpkin position="top-20 right-16" size="text-5xl" />
      <Pumpkin position="bottom-20 left-20" size="text-6xl" />
      <Pumpkin position="bottom-10 right-10" size="text-4xl" />
      
      <SpiderWeb position="top-1/4 left-1/4" />
      <SpiderWeb position="top-1/3 right-1/3" />
      <SpiderWeb position="bottom-1/3 left-1/2" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="font-halloween text-5xl md:text-7xl lg:text-8xl text-orange-400 neon-glow mb-6"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            RESENHÃO SUBMUNDO
          </motion.h1>

          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <p className="font-spooky text-2xl md:text-3xl lg:text-4xl text-orange-300 mb-2">
              Data: <span className="blur-md suspense-blur bg-orange-400/20 px-2 py-1 rounded">25</span>/10
            </p>
          </motion.div>

          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <p className="font-spooky text-xl md:text-2xl lg:text-3xl text-orange-300">
              Local: <span className="blur-md suspense-blur bg-orange-400/20 px-2 py-1 rounded">TEÇA BAR E EVENTOS</span>
            </p>
          </motion.div>

          <motion.p
            className="font-spooky text-lg md:text-xl lg:text-2xl text-orange-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            Ingressos ainda não liberados. Prepare-se para o susto.
          </motion.p>

          <motion.a
            href="https://chat.whatsapp.com/H6m9iFGmP7FAxg92etKuW3"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105 float inline-block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            whileHover={{ 
              boxShadow: '0 0 30px #ff6b35, 0 0 60px #ff6b35',
              scale: 1.05 
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Me Avise Quando Liberar</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
        </motion.div>
      </div>

      <motion.footer
        className="absolute bottom-0 left-0 right-0 p-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <div className="flex flex-col items-center space-y-4">
          <p className="font-spooky text-orange-300 text-lg">
            RESENHÃO SUBMUNDO 2025
          </p>
        </div>
      </motion.footer>
    </div>
  );
}
