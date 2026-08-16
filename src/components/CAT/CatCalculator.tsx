import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface CatCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CatCalculator({ isOpen, onClose }: CatCalculatorProps) {
  const [position, setPosition] = useState({ x: 200, y: 120 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  
  // Calculator logic states
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [memory, setMemory] = useState<number>(0);
  const [hasMemory, setHasMemory] = useState(false);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);
  const [lastOp, setLastOp] = useState('');
  const [storedVal, setStoredVal] = useState<number | null>(null);

  // Position dragging handler
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag on header click, not on buttons or close icon
    if ((e.target as HTMLElement).closest('.calc-close-btn')) return;
    
    setDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      setPosition({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      });
    };

    const handleMouseUp = () => {
      setDragging(false);
    };

    if (dragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragging]);

  if (!isOpen) return null;

  // Handle calculator actions
  const handleDigit = (digit: string) => {
    if (display === '0' || shouldResetDisplay) {
      setDisplay(digit);
      setShouldResetDisplay(false);
    } else {
      if (digit === '.' && display.includes('.')) return;
      setDisplay(display + digit);
    }
  };

  const handleBackspace = () => {
    if (shouldResetDisplay) return;
    if (display.length <= 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setFormula('');
    setStoredVal(null);
    setLastOp('');
    setShouldResetDisplay(false);
  };

  const handleToggleSign = () => {
    if (display === '0') return;
    if (display.startsWith('-')) {
      setDisplay(display.slice(1));
    } else {
      setDisplay('-' + display);
    }
  };

  const handleOperator = (op: string) => {
    const current = parseFloat(display);
    
    if (storedVal !== null && !shouldResetDisplay) {
      const result = calculate(storedVal, current, lastOp);
      setDisplay(String(result));
      setStoredVal(result);
      setFormula(`${result} ${op}`);
    } else {
      setStoredVal(current);
      setFormula(`${display} ${op}`);
    }
    
    setLastOp(op);
    setShouldResetDisplay(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': 
        if (b === 0) return 0;
        return a / b;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (storedVal === null || lastOp === '') return;
    const current = parseFloat(display);
    const result = calculate(storedVal, current, lastOp);
    
    setDisplay(String(result));
    setFormula('');
    setStoredVal(null);
    setLastOp('');
    setShouldResetDisplay(true);
  };

  const handleSqrt = () => {
    const val = parseFloat(display);
    if (val < 0) {
      setDisplay('Invalid Input');
    } else {
      setDisplay(String(Math.sqrt(val)));
    }
    setShouldResetDisplay(true);
  };

  const handleReciprocal = () => {
    const val = parseFloat(display);
    if (val === 0) {
      setDisplay('Cannot divide by zero');
    } else {
      setDisplay(String(1 / val));
    }
    setShouldResetDisplay(true);
  };

  const handlePercent = () => {
    const val = parseFloat(display);
    setDisplay(String(val / 100));
    setShouldResetDisplay(true);
  };

  // Memory Actions
  const handleMC = () => {
    setMemory(0);
    setHasMemory(false);
  };

  const handleMR = () => {
    setDisplay(String(memory));
    setShouldResetDisplay(true);
  };

  const handleMS = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) {
      setMemory(val);
      setHasMemory(true);
      setShouldResetDisplay(true);
    }
  };

  const handleMPlus = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) {
      setMemory(prev => prev + val);
      setHasMemory(true);
      setShouldResetDisplay(true);
    }
  };

  const handleMMinus = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) {
      setMemory(prev => prev - val);
      setHasMemory(true);
      setShouldResetDisplay(true);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: 9999,
      }}
      className="w-[280px] bg-[#E8EBF2] border border-[#A0A5B5] rounded-lg shadow-2xl overflow-hidden font-sans select-none"
    >
      {/* Title bar */}
      <div
        onMouseDown={handleMouseDown}
        className="bg-[#0f2d59] text-white px-3 py-2 flex items-center justify-between cursor-move text-sm font-semibold"
      >
        <span className="flex items-center gap-1.5">
          Calculator {hasMemory && <span className="bg-amber-500 text-black text-[9px] px-1 rounded font-bold">M</span>}
        </span>
        <button
          onClick={onClose}
          className="calc-close-btn text-white/80 hover:text-white p-0.5 rounded transition-colors"
        >
          <X size={15} />
        </button>
      </div>

      {/* Screen Displays */}
      <div className="p-3 bg-white border-b border-[#C8CCD6]">
        <div className="text-[10px] text-gray-500 text-right min-h-[14px] font-mono tracking-tight overflow-hidden text-ellipsis whitespace-nowrap">
          {formula || ' '}
        </div>
        <div className="text-xl text-gray-900 text-right font-semibold font-mono tracking-tight truncate min-h-[28px] mt-0.5">
          {display}
        </div>
      </div>

      {/* Button Keyboard */}
      <div className="p-2.5 grid grid-cols-5 gap-1 bg-[#E1E5ED]">
        {/* Row 1 */}
        <button onClick={handleMC} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">MC</button>
        <button onClick={handleMR} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">MR</button>
        <button onClick={handleMS} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">MS</button>
        <button onClick={handleMPlus} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">M+</button>
        <button onClick={handleMMinus} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">M-</button>

        {/* Row 2 */}
        <button onClick={handleBackspace} className="bg-[#E54C38] hover:bg-[#D43D2A] text-white font-bold text-xs py-2 rounded border border-[#C63E2D] active:scale-95 transition-all">←</button>
        <button onClick={handleClear} className="bg-[#E54C38] hover:bg-[#D43D2A] text-white font-bold text-xs py-2 rounded border border-[#C63E2D] active:scale-95 transition-all">C</button>
        <button onClick={handleToggleSign} className="bg-[#E54C38] hover:bg-[#D43D2A] text-white font-bold text-xs py-2 rounded border border-[#C63E2D] active:scale-95 transition-all">+/-</button>
        <button onClick={handleSqrt} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">√</button>
        <button onClick={handlePercent} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">%</button>

        {/* Row 3 */}
        <button onClick={() => handleDigit('7')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">7</button>
        <button onClick={() => handleDigit('8')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">8</button>
        <button onClick={() => handleDigit('9')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">9</button>
        <button onClick={() => handleOperator('/')} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-sm py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">÷</button>
        <button onClick={handleReciprocal} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-semibold text-xs py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">1/x</button>

        {/* Row 4 */}
        <button onClick={() => handleDigit('4')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">4</button>
        <button onClick={() => handleDigit('5')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">5</button>
        <button onClick={() => handleDigit('6')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">6</button>
        <button onClick={() => handleOperator('*')} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-sm py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">x</button>
        
        {/* Equals key spans 2 rows vertically */}
        <button
          onClick={handleEquals}
          style={{ gridRow: 'span 2' }}
          className="bg-[#0f2d59] hover:bg-[#1a3f72] text-white font-bold text-lg rounded border border-[#0d264c] active:scale-95 transition-all flex items-center justify-center"
        >
          =
        </button>

        {/* Row 5 */}
        <button onClick={() => handleDigit('1')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">1</button>
        <button onClick={() => handleDigit('2')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">2</button>
        <button onClick={() => handleDigit('3')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">3</button>
        <button onClick={() => handleOperator('-')} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-sm py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">-</button>

        {/* Row 6 */}
        <button onClick={() => handleDigit('0')} style={{ gridColumn: 'span 2' }} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">0</button>
        <button onClick={() => handleDigit('.')} className="bg-white hover:bg-gray-50 text-[#111] font-bold text-sm py-2 rounded border border-[#C0C3CC] active:scale-95 transition-all">.</button>
        <button onClick={() => handleOperator('+')} className="bg-[#D1D5DF] hover:bg-[#C2C6D1] text-[#222] font-bold text-sm py-2 rounded border border-[#B0B4C0] active:scale-95 transition-all">+</button>
        
        {/* Placeholder to fill the grid slot under '=' */}
        <div className="bg-transparent" />
      </div>
    </div>
  );
}
