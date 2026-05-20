import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LogIn, Code2, ChevronDown } from "lucide-react";

interface LoginDropdownProps {
  label: string;
  className?: string;
  partnerOnly?: boolean;
  onPartnerClick?: () => void;
  icon?: React.ReactNode;
  containerClassName?: string;
}

export const LoginDropdown: React.FC<LoginDropdownProps> = ({
  label,
  className = "",
  partnerOnly = false,
  onPartnerClick,
  icon,
  containerClassName = "relative inline-block text-left",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  // If partnerOnly is active, avoid rendering dropdown; acts as a direct link or direct event
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (partnerOnly) {
      if (onPartnerClick) {
        onPartnerClick();
      } else {
        window.open("https://connect.bigul.co/partner/login", "_blank", "noopener,noreferrer");
      }
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  const handleLinkClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className={containerClassName} ref={dropdownRef}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.04, translateY: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClick}
        className={`${className} flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap`}
      >
        {icon}
        <span>{label}</span>
        {!partnerOnly && (
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ml-1 opacity-70 ${isOpen ? "rotate-180 text-groww" : ""}`}
          />
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && !partnerOnly && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute z-50 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800"
          >
            <div className="py-2.5 divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => handleLinkClick("https://connect.bigul.co/login")}
                className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 transition-colors group-hover:bg-teal-100">
                  <LogIn size={15} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 text-[13px] leading-tight">Client Login</span>
                  <span className="text-[10px] text-slate-500 font-medium">Standard trading dashboard</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick("https://connect.bigul.co/partner/login")}
                className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-center gap-3 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 transition-colors group-hover:bg-indigo-100">
                  <Code2 size={15} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 text-[13px] leading-tight">Fintech/Vendor Login</span>
                  <span className="text-[10px] text-slate-500 font-medium">Partner API & B2B portal</span>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
