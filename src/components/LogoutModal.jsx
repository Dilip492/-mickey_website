
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, X } from "lucide-react";

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#241116]/60 px-4 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        onClick={(e) => e.stopPropagation()}
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 20 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-[#9B562E]/20 bg-[#FFFaf5] p-7 shadow-2xl sm:p-9"
                    >
                        {/* Decorative accent */}
                        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#441D28] via-[#E7B25A] to-[#9B562E]" />

                        {/* Close */}
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close confirmation"
                            className="absolute right-5 top-5 rounded-full p-2 text-[#987B70] transition hover:bg-[#F1DBC2] hover:text-[#441D28]"
                        >
                            <X size={19} />
                        </button>

                        {/* Icon */}
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F1DBC2]">
                            <LogOut
                                size={27}
                                strokeWidth={1.7}
                                className="text-[#441D28]"
                            />
                        </div>

                        {/* Content */}
                        <div className="mt-6 text-center">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9B562E]">
                                My Mickey's Account
                            </p>

                            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#441D28]">
                                Leaving So Soon?
                            </h2>

                            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#987B70]">
                                Are you sure you want to sign out of your
                                Mickey's account? We'd love to see you again.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 rounded-full border border-[#9B562E]/30 bg-transparent px-5 py-3.5 text-sm font-semibold text-[#441D28] transition hover:bg-[#F1DBC2]"
                            >
                                Stay Logged In
                            </button>

                            <button
                                type="button"
                                onClick={onConfirm}
                                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#441D28] px-5 py-3.5 text-sm font-semibold text-[#F1DBC2] shadow-lg shadow-[#441D28]/15 transition hover:bg-[#9B562E]"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </div>

                        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.18em] text-[#987B70]/70">
                            Good mornings. Great evenings.
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
