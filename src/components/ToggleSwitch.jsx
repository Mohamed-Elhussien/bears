import { motion, AnimatePresence } from 'framer-motion';

export default function ToggleSwitch({ isOn, onToggle, colorOn = '#6366f1', label }) {
  return (
    <div className="flex items-center gap-3">
      {/* Fun label */}
      <AnimatePresence mode="wait">
        {!isOn ? (
          <motion.span
            key="fun"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-bold text-white/40"
          >
            🐾 Fun
          </motion.span>
        ) : (
          <motion.span
            key="pro"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="text-xs font-bold"
            style={{ color: colorOn }}
          >
            💼 Pro
          </motion.span>
        )}
      </AnimatePresence>

      {/* Track */}
      <motion.button
        role="switch"
        aria-checked={isOn}
        aria-label={label}
        onClick={onToggle}
        className="relative w-14 h-7 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        style={{
          background: isOn ? colorOn : 'rgba(255,255,255,0.1)',
          boxShadow: isOn ? `0 0 20px ${colorOn}55` : 'none',
          transition: 'background 0.35s ease, box-shadow 0.35s ease',
        }}
        whileTap={{ scale: 0.93 }}
      >
        {/* Thumb */}
        <motion.span
          layout
          className="absolute top-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
          animate={{ x: isOn ? 30 : 4 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          style={{
            background: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          {isOn ? '💼' : '🐾'}
        </motion.span>
      </motion.button>
    </div>
  );
}
