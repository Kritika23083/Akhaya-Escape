"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

interface FormSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export function FormSuccessModal({ isOpen, onClose, title, message }: FormSuccessModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg w-full text-center overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-neutral/50 hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary" strokeWidth={2} />
            </div>

            <h3 className="font-serif text-3xl font-medium text-foreground mb-4">
              {title}
            </h3>
            <p className="text-neutral text-base leading-relaxed mb-8">
              {message}
            </p>

            <button
              onClick={onClose}
              className="bg-primary text-white font-medium w-full py-4 rounded-xl hover:bg-primary/90 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
