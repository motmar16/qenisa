import { useState, useEffect, useRef } from 'react';
import './QenisaAnimation.css';

const CYCLE_MS = 20000;
const FALL_MS = 800;
const MORPH_MS = 120;
const RISE_MS = 700;

export default function QenisaAnimation() {
  const [phase, setPhase] = useState('hold');
  const timers = useRef([]);

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const schedule = (fn, delay) => {
      const id = setTimeout(fn, delay);
      timers.current.push(id);
    };

    const runCycle = () => {
      setPhase('reset');
      schedule(() => {
        setPhase('start');
        schedule(() => setPhase('fall'), 80);
        schedule(() => setPhase('morph'), 80 + FALL_MS);
        schedule(() => setPhase('rise'), 80 + FALL_MS + MORPH_MS);
        schedule(() => setPhase('hold'), 80 + FALL_MS + MORPH_MS + RISE_MS);
        schedule(runCycle, CYCLE_MS);
      }, 20);
    };

    runCycle();
    return clearAll;
  }, []);

  return (
    <div className={`qenisa-anim qenisa-anim--${phase}`} aria-label="denisa devine qenisa">
      <div className="qenisa-anim__stage">
        <span className="qenisa-anim__slot">
          <span className="qenisa-anim__d">d</span>
          <span className="qenisa-anim__q">q</span>
        </span>
        <span className="qenisa-anim__letter qenisa-anim__e">e</span>
        <span className="qenisa-anim__letter qenisa-anim__n">n</span>
        <span className="qenisa-anim__letter qenisa-anim__i">i</span>
        <span className="qenisa-anim__letter qenisa-anim__s">s</span>
        <span className="qenisa-anim__letter qenisa-anim__a">a</span>
      </div>
    </div>
  );
}
