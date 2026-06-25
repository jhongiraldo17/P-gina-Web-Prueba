import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  opacity: number;
}

export default function MinecraftCursor() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    let particleId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      setMousePos({ x, y });
      
      // Emit diamonds, neon cyan, red & white particles
      const colors = ['#00E5FF', '#00A8FF', '#E11D48', '#FFFFFF'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const newParticle: Particle = {
        id: particleId++,
        x,
        y,
        color: randomColor,
        size: Math.random() * 6 + 3, // Blocky 3px to 9px particles
        rotation: Math.random() * 360,
        opacity: 1,
      };

      setParticles((prev) => [...prev.slice(-20), newParticle]); // Maintain max 20 particles
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            y: p.y + 1.2, // Gravity fall
            opacity: p.opacity - 0.08,
            size: Math.max(0, p.size - 0.4),
          }))
          .filter((p) => p.opacity > 0)
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none">
      {/* 1. Particle trail falling from the cursor */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
            boxShadow: `0 0 6px ${p.color}`,
            borderRadius: '1px', // Retro blocky corners
            transition: 'opacity 30ms linear, transform 30ms linear',
          }}
        />
      ))}

      {/* 2. Custom Minecraft Diamond Sword Cursor Element */}
      {mousePos.x >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: mousePos.x,
            top: mousePos.y,
            transform: `translate(-10px, -12px) rotate(${isClicked ? '-65deg' : '-40deg'}) scale(${isClicked ? 0.88 : 1})`,
            transformOrigin: '15% 15%', // Aligns the blade tip with the actual mouse coordinates
            transition: 'transform 0.04s ease-out',
          }}
        >
          <img
            src="https://mpclsyydxovoqemqwusg.supabase.co/storage/v1/object/sign/Videos%20o%20imagenes/622-6224959_minecraft-diamond-sword-espada-de-diamante-minecraft-png.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zN2ZmNDVhNy1lZWJmLTQ3YzktOTIzNS0yMGViYzEzN2UzYTkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJWaWRlb3MgbyBpbWFnZW5lcy82MjItNjIyNDk1OV9taW5lY3JhZnQtZGlhbW9uZC1zd29yZC1lc3BhZGEtZGUtZGlhbWFudGUtbWluZWNyYWZ0LXBuZy5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgyMzQ1NzUzLCJleHAiOjE4MTM4ODE3NTN9.XMkxNJA65x5O1yUxgVA4zLEG5PUjZRM_0NWslgiUrSs"
            alt="Espada Diamante"
            className="w-10 h-10 object-contain drop-shadow-[0_0_5px_rgba(0,229,255,0.7)]"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
}
