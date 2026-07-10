import { useEffect, useRef } from 'react';
import './QenisaAnimation.css';

const CYCLE_MS = 20000;
const ANIM_MS = 1600;
const ARC_HEIGHT = 38;
const ARC_ROTATE = 82;

function arcProgress(t) {
  if (t < 0.5) {
    const p = t / 0.5;
    return p * p;
  }
  const p = (t - 0.5) / 0.5;
  return (1 - p) * (1 - p);
}

export default function QenisaAnimation() {
  const letterRef = useRef(null);
  const lettersRef = useRef([]);
  const cycleStart = useRef(performance.now());

  useEffect(() => {
    let frame;

    const tick = (now) => {
      const elapsed = (now - cycleStart.current) % CYCLE_MS;
      const animating = elapsed < ANIM_MS;
      const t = animating ? elapsed / ANIM_MS : 1;
      const arc = animating ? arcProgress(t) : 0;
      const y = arc * ARC_HEIGHT;
      const rotate = arc * ARC_ROTATE;
      const letterShift = animating && t <= 0.5 ? arc * 2.5 : 0;
      const char = t < 0.5 ? 'd' : 'q';

      if (letterRef.current) {
        letterRef.current.textContent = char;
        letterRef.current.style.transform = `translate3d(0, ${y}px, 0) rotate(${rotate}deg)`;
      }
      lettersRef.current.forEach((el) => {
        if (el) el.style.transform = `translate3d(0, ${letterShift}px, 0)`;
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="qenisa-anim" aria-label="denisa devine qenisa">
      <div className="qenisa-anim__stage">
        <span className="qenisa-anim__slot">
          <span className="qenisa-anim__letter-slot" ref={letterRef}>d</span>
        </span>
        {['e', 'n', 'i', 's', 'a'].map((letter, i) => (
          <span
            key={letter}
            className={`qenisa-anim__letter qenisa-anim__${letter}`}
            ref={(el) => { lettersRef.current[i] = el; }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}
