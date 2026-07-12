import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import ReservationWizard from './ReservationWizard';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2a170a]/60 backdrop-blur-sm cursor-pointer"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-[#f5f4ef] rounded-3xl shadow-2xl overflow-hidden h-[90vh] sm:h-[700px] max-h-[90vh] flex flex-col border border-[#8B2C2C]/10"
          >
            <div className="absolute top-4 right-4 z-10">
              <button 
                onClick={onClose}
                className="w-10 h-10 bg-white/50 hover:bg-white rounded-full flex items-center justify-center text-[#2a170a] transition-colors border border-[#2a170a]/10 backdrop-blur-md shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 p-6 sm:p-8 overflow-hidden relative">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[url('https://raw.githubusercontent.com/Abdulkoko-10/Peach-Garden-/Abdulkoko-10-Garden/public/backgrounds/cherry-blossom.png')] bg-cover bg-no-repeat opacity-10 pointer-events-none mix-blend-multiply" />
               <ReservationWizard onClose={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
