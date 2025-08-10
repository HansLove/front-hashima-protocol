import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    canvasOptions: {
      autoClear: boolean;
      autoPushPop: boolean;
    };
  }
}

const AnimationCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
  
    const ctx = canvas.getContext('2d');
    if (!ctx) return; // Aseguramos que `ctx` no sea null
  
    // Opciones de canvas
    window.canvasOptions = {
      autoClear: true,
      autoPushPop: true,
    };
  
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
  
    // Función auxiliar de interpolación lineal (lerp)
    const lerp = (start: number, end: number, t: number) => {
      return start * (1 - t) + end * t;
    };
  
    const count = 40;
    const c = 1 / count;
  
    function draw() {
      if (!ctx) return;
  
      if (window.canvasOptions.autoClear) {
        ctx.clearRect(0, 0, width, height);
      }
      ctx.strokeStyle = '#EA580D';
      ctx.beginPath();
  
      const time_ = Date.now() * 0.0001;
  
      for (let i = 0; i < count; i++) {
        const t_ = i * c;
  
        const time = (time_ + t_) % 1;
        const t = ease.quint.in(time, 0, 1, 1);
        const ty = ease.quint.out(t, 0, 1, 1);
  
        const x = lerp(width, 0, t);
        const y = ty * height * 0.4;
  
        ctx.moveTo(x, y);
        ctx.lineTo(x, height - y);
      }
  
      ctx.stroke();
    }
  
    const ease = {
      quint: {
        in: (t: number, b: number, c: number, d: number) => {
          return c * (t /= d) * t * t * t * t + b;
        },
        out: (t: number, b: number, c: number, d: number) => {
          return c * ((t = t / d - 1) * t * t * t * t + 1) + b;
        },
      },
    };
  
    // Iniciar el loop de animación
    function animate() {
      draw();
      requestAnimationFrame(animate);
    }
  
    animate();
  
    // Limpiar el canvas al desmontar el componente
    return () => {
      if (ctx) ctx.clearRect(0, 0, width, height); // Verificación antes de limpiar
    };
  }, []);

  return (
    <div className="absolute w-full h-screen">
      <canvas ref={canvasRef} className="w-full h-full"></canvas>
    </div>
  );
};

export default AnimationCanvas;
