'use client';

import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
    duration?: number;
}

export function Toast({ message, isVisible, onClose, duration = 3000 }: ToastProps) {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [isVisible, duration, onClose]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-20 right-8 z-50 animate-in fade-in slide-in-from-top-5 duration-300">
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px]">
                <CheckCircle2 size={20} className="text-green-600" />
                <p className="text-sm font-medium flex-1">{message}</p>
                <button onClick={onClose} className="text-green-600 hover:text-green-800">
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}
