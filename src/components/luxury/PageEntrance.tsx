import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import logoImg from "@/assets/OffWhite_Logo2.png";
import { EASE_LUXURY } from "@/lib/motion";

export function PageEntrance() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const seen = sessionStorage.getItem("offwhite-entrance");
    if (seen) return;
    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("offwhite-entrance", "1");
    }, 2200);
    return () => clearTimeout(t);
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--ivory)] bg-linen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE_LUXURY }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }}
            transition={{ duration: 1, ease: EASE_LUXURY }}
            className="text-center"
          >
            <img src={logoImg} alt="The Off White" className="h-28 w-auto mx-auto object-contain" />
            <motion.div
              className="mt-8 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE_LUXURY }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
