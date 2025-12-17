import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import "./Popup.css";
import "./christmas.css";

const Popup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const canvasRef = useRef(null);
  const canvas2Ref = useRef(null);
  const animationsRef = useRef({ timelines: [], ticker: null });

  useEffect(() => {
    // Temporizador con 3000ms de delay antes de montar el componente
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // useEffect para inicializar las animaciones cuando el popup se abre
  useEffect(() => {
    if (!isOpen) return;

    // Esperar un frame para asegurar que los canvas estén montados
    const initAnimations = () => {
      const c = canvasRef.current;
      const c2 = canvas2Ref.current;
      
      if (!c || !c2) return;

      const ctx = c.getContext("2d");
      const ctx2 = c2.getContext("2d");
      const cw = (c.width = 1920);
      const ch = (c.height = 1920);
      c2.width = c2.height = 1920;

      const T = Math.PI * 2;
      const m = { x: cw / 2, y: 0 };
      const xTo = gsap.quickTo(m, "x", { duration: 1.5, ease: "expo" });
      const yTo = gsap.quickTo(m, "y", { duration: 1.5, ease: "expo" });

      const arr = []; // tree particles
      const arr2 = []; // snow particles

      // Event listener para el mouse
      const handlePointerMove = (e) => {
        const rect = c.getBoundingClientRect();
        const mouseX = e.x - rect.left;
        const mouseY = e.y - rect.top;
        const scaleX = c.width / rect.width;
        const scaleY = c.height / rect.height;
        const scaledMouseX = mouseX * scaleX;
        const scaledMouseY = mouseY * scaleY;
        xTo(scaledMouseX);
        yTo(scaledMouseY);
      };

      c.addEventListener("pointermove", handlePointerMove);

      // Función para crear destellos
      function createSparkle() {
        const randomIndex = Math.floor(Math.random() * arr.length);
        const particle = arr[randomIndex];

        const timeline = gsap
          .timeline()
          .to(particle, {
            duration: 0.3,
            sparkleIntensity: 3,
            ease: "power2.out",
          })
          .to(particle, {
            duration: 0.5,
            sparkleIntensity: 1,
            ease: "power2.in",
          });
        
        animationsRef.current.timelines.push(timeline);
      }

      // Generar destellos periódicos
      const sparkleInterval = setInterval(() => {
        const numSparkles = Math.floor(Math.random() * 4) + 50;
        for (let i = 0; i < numSparkles; i++) {
          setTimeout(() => createSparkle(), Math.random() * 500);
        }
      }, 1000);

      // Crear partículas
      for (let i = 0; i < 999; i++) {
        arr.push({
          i: i,
          cx: cw / 2,
          cy: gsap.utils.mapRange(0, 999, 150, 1800, i),
          r: i < 900 ? gsap.utils.mapRange(0, 999, 1.5, 370, i) : 25,
          dot: 4.5,
          prog: 0.25,
          s: 1,
          sparkleIntensity: 1,
        });

        const d = 99;
        arr[i].t = gsap
          .timeline({ repeat: -1 })
          .to(arr[i], { duration: d, prog: "+=1", ease: "slow(0.3, 0.4)" })
          .to(
            arr[i],
            { duration: d / 2, s: 0.15, repeat: 1, yoyo: true, ease: "power3.inOut" },
            0
          )
          .seek(Math.random() * d);

        animationsRef.current.timelines.push(arr[i].t);

        arr2.push({
          x: cw * Math.random(),
          y: -9,
          i: i,
          s: 1.5 + 2.5 * Math.random(),
          a: 0.1 + 0.5 * Math.random(),
        });

        arr2[i].t = gsap
          .to(arr2[i], { ease: "none", y: ch, repeat: -1 })
          .seek(Math.random() * 99)
          .timeScale(arr2[i].s / 700);

        animationsRef.current.timelines.push(arr2[i].t);
      }

      // Función de render
      function render() {
        ctx.clearRect(0, 0, cw, ch);
        ctx2.clearRect(0, 0, cw, ch);
        arr.forEach((c) => drawDot(c));
        arr2.forEach((c) => drawSnow(c));
      }

      ctx.fillStyle = ctx2.fillStyle = "#fff";
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.globalCompositeOperation = "lighter";

      function drawDot(c) {
        const angle = c.prog * T;
        const vs = 0.2;
        const x = Math.cos(angle) * c.r + c.cx;
        const y = Math.sin(angle) * c.r * vs + c.cy;
        const d = Math.sqrt((x - m.x) ** 2 + (y - m.y) ** 2);
        const ms = gsap.utils.clamp(0.25, 1, d / cw);

        const sparkle = c.sparkleIntensity || 1;
        const finalScale = ms / sparkle;

        ctx.beginPath();
        ctx.arc(x, y, (c.dot * c.s) / 2 / finalScale, 0, T);
        ctx.fill();
        ctx.lineWidth = (c.dot * c.s * 2) / finalScale;
        ctx.stroke();
      }

      function drawSnow(c) {
        const ys = gsap.utils.interpolate(1.3, 0.1, c.y / ch);
        ctx2.save();

        ctx2.beginPath();
        ctx2.translate(c.x, c.y);
        ctx2.rotate(50 * c.t.progress());
        ctx2.arc(
          gsap.utils.interpolate(-27, 27, c.i / 999),
          gsap.utils.interpolate(-12, 12, c.i / 999),
          c.s * ys,
          0,
          T
        );
        ctx2.globalAlpha = c.a * ys;
        ctx2.fill();
        ctx2.restore();
      }

      // Agregar ticker
      animationsRef.current.ticker = render;
      gsap.ticker.add(render);

      // Animaciones de intro
      gsap.from(arr, { duration: 1, dot: 0, ease: "back.out(9)", stagger: -0.0009 });
      gsap.from(m, { duration: 1.5, y: ch * 1.2, ease: "power2.inOut" });

      // Cleanup function
      return () => {
        c.removeEventListener("pointermove", handlePointerMove);
        clearInterval(sparkleInterval);
        gsap.ticker.remove(render);
        animationsRef.current.timelines.forEach((timeline) => timeline.kill());
        animationsRef.current.timelines = [];
      };
    };

    // Usar requestAnimationFrame para asegurar que el DOM esté listo
    const rafId = requestAnimationFrame(initAnimations);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div className="popup-container">
          <div className="popup-content">
            <div id="fixed-bg">
              <div className="aurora"></div>
              <canvas ref={canvas2Ref} id="c2"></canvas>
              <canvas ref={canvasRef} id="c"></canvas>
              <div id="christmas-message">
                <h2>En Amano Reformas y Decoración</h2>
                <h2>queremos agradecer tu confianza durante este año.</h2>
                <h2>Que esta Navidad te traiga hogar, ilusión y nuevos proyectos llenos de vida.</h2>
                <h2>¡Nos encantará seguir construyendo contigo en 2026!</h2>
                <h2>¡Felices Fiestas!</h2>
              </div>
            </div>
            <button onClick={handleClose}>×</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
