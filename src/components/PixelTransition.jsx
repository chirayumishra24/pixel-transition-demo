import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './PixelTransition.css';

function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 7,
  pixelColor = '#ffffff',
  animationStepDuration = 0.3,
  once = false,
  className = '',
  style = {}
}) {
  const pixelGridRef = useRef(null);
  const activeRef = useRef(null);
  const delayedCallRef = useRef(null);
  const audioRef = useRef(null);

  const [isActive, setIsActive] = useState(false);

  /* ===============================
     CREATE PIXEL GRID
  =============================== */
  useEffect(() => {
    const grid = pixelGridRef.current;
    if (!grid) return;

    grid.innerHTML = '';

    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const pixel = document.createElement('div');
        pixel.className = 'pixelated-image-card__pixel';
        pixel.style.backgroundColor = pixelColor;

        const size = 100 / gridSize;
        pixel.style.width = `${size}%`;
        pixel.style.height = `${size}%`;
        pixel.style.left = `${c * size}%`;
        pixel.style.top = `${r * size}%`;

        grid.appendChild(pixel);
      }
    }
  }, [gridSize, pixelColor]);

  /* ===============================
     PIXEL ANIMATION
  =============================== */
  const animatePixels = activate => {
    setIsActive(activate);

    const pixels =
      pixelGridRef.current?.querySelectorAll('.pixelated-image-card__pixel');
    if (!pixels || !pixels.length) return;

    gsap.killTweensOf(pixels);
    delayedCallRef.current?.kill();

    // 🔊 play sound
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }

    gsap.set(pixels, { display: 'none' });

    const stagger = animationStepDuration / pixels.length;

    gsap.to(pixels, {
      display: 'block',
      duration: 0,
      stagger: { each: stagger, from: 'random' }
    });

    delayedCallRef.current = gsap.delayedCall(animationStepDuration, () => {
      if (activeRef.current) {
        activeRef.current.style.display = activate ? 'block' : 'none';
      }
    });

    gsap.to(pixels, {
      display: 'none',
      duration: 0,
      delay: animationStepDuration,
      stagger: { each: stagger, from: 'random' }
    });
  };

  /* ===============================
     AUTO ANIMATION (EVERY 6s)
  =============================== */
  useEffect(() => {
    const interval = setInterval(() => {
      animatePixels(!isActive);
    }, 6000); // ⏱️ 6 seconds

    return () => clearInterval(interval);
  }, [isActive]);

  /* ===============================
     RENDER
  =============================== */
  return (
    <div className={`pixelated-image-card ${className}`} style={style}>
      <div className="pixelated-image-card__default">
        {firstContent}
      </div>

      <div
        className="pixelated-image-card__active"
        ref={activeRef}
        style={{ display: 'none' }}
      >
        {secondContent}
      </div>

      <div
        className="pixelated-image-card__pixels"
        ref={pixelGridRef}
      />

      {/* 🔊 Audio */}
      <audio
        ref={audioRef}
        src="/pixel.mp3"
        preload="auto"
      />
    </div>
  );
}

export default PixelTransition;
