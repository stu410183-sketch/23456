/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden cursor-none">
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        {/* Main Background - Using a high-quality atmospheric Unsplash image of the Great Wall */}
        <img
          src="https://images.unsplash.com/photo-1547038577-da80abbc4c19?auto=format&fit=crop&q=100&w=2500"
          alt="Ancient Great Wall View"
          className="w-full h-full object-cover grayscale-[20%] sepia-[10%]"
          referrerPolicy="no-referrer"
        />
        
        {/* Soft Vignette and Narrative Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        
        <div className="absolute bottom-12 left-12 max-w-xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-4xl font-serif font-bold text-stone-100 mb-4 tracking-widest"
          >
            萬里長征 ‧ 雲巔之下
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-stone-400 font-light leading-relaxed italic"
          >
            「一列中國古代隊伍從山頂，向著山底的萬里長城緩慢前進。」
          </motion.p>
        </div>

        {/* Status indicator for the AI generation constraint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute top-6 right-6 flex items-center gap-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[10px] uppercase tracking-widest text-stone-500 font-medium">
            AI 視覺化處理中 (配額受限)
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
