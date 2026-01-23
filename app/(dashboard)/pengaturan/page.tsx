'use client';

import { Shield, Lock, Smartphone, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    // State
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [passwordStep, setPasswordStep] = useState<'input' | 'otp'>('input');

    // Toast State
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");

    // Functions
    const handleToggle2FA = () => {
        // In a real app, this might trigger a verification flow too
        setIs2FAEnabled(!is2FAEnabled);
    };

    const handleChangePasswordClick = () => {
        setPasswordStep('input');
        setIsPasswordModalOpen(true);
    };

    const handlePasswordSubmit = () => {
        if (is2FAEnabled) {
            setPasswordStep('otp');
        } else {
            // Normal flow without 2FA
            setIsPasswordModalOpen(false);
            setToastMessage("Password berhasil diubah");
            setShowToast(true);
        }
    };

    const handleOTPSuccess = () => {
        setIsPasswordModalOpen(false);
        setToastMessage("Password berhasil diubah");
        setShowToast(true);
    };

    return (
        <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft size={16} />
                Kembali ke Dashboard
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">Pengaturan Akun</h1>
                <p className="text-gray-500 mt-1">Kelola keamanan dan preferensi akun Anda</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Header Section */}
                <div className="p-6 border-b border-gray-100 flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                        <Shield size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Keamanan Akun</h2>
                        <p className="text-gray-500 text-sm">Kelola password dan keamanan</p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    {/* Password Section */}
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="text-gray-400">
                                <Lock size={20} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-gray-900">Password</h3>
                                <p className="text-xs text-gray-500">Terakhir diubah 30 hari lalu</p>
                            </div>
                        </div>
                        <button
                            onClick={handleChangePasswordClick}
                            className="px-4 py-2 bg-white border border-blue-200 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
                        >
                            Ubah Password
                        </button>
                    </div>

                    {/* 2FA Section */}
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="text-gray-400">
                                <Smartphone size={20} />
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-gray-900">Autentikasi 2 Faktor (2FA)</h3>
                                <p className="text-xs text-gray-500">Aktif - Kode OTP via Email/WhatsApp</p>
                            </div>
                        </div>

                        <button
                            onClick={handleToggle2FA}
                            className={cn(
                                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                                is2FAEnabled ? "bg-green-500" : "bg-gray-200"
                            )}
                        >
                            <span className={cn(
                                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                                is2FAEnabled ? "translate-x-6" : "translate-x-1"
                            )} />
                        </button>
                        <span className={cn(
                            "ml-3 text-sm font-medium",
                            is2FAEnabled ? "text-green-600" : "text-gray-500"
                        )}>
                            {is2FAEnabled ? "Aktif" : "Nonaktif"}
                        </span>

                    </div>
                </div>
            </div>

            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
                step={passwordStep}
                onPasswordSubmit={handlePasswordSubmit}
                onOTPSuccess={handleOTPSuccess}
            />

            <Toast
                message={toastMessage}
                isVisible={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}

// Subcomponent: Change Password Modal Logic
interface ChangePasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    step: 'input' | 'otp';
    onPasswordSubmit: () => void;
    onOTPSuccess: () => void;
}

function ChangePasswordModal({ isOpen, onClose, step, onPasswordSubmit, onOTPSuccess }: ChangePasswordModalProps) {
    if (!isOpen) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={step === 'input' ? "Ubah Password" : " "}
        >
            {step === 'input' ? (
                <PasswordInputStep onCancel={onClose} onSubmit={onPasswordSubmit} />
            ) : (
                <OTPVerificationStep onSuccess={onOTPSuccess} />
            )}
        </Modal>
    );
}

function PasswordInputStep({ onCancel, onSubmit }: { onCancel: () => void, onSubmit: () => void }) {
    return (
        <div className="space-y-4">
            <p className="text-sm text-gray-500 -mt-2 mb-4">Masukkan password baru Anda</p>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password Saat Ini</label>
                <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
                <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password Baru</label>
                <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
            </div>

            <div className="flex gap-3 pt-4">
                <button onClick={onCancel} className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
                    Batal
                </button>
                <button onClick={onSubmit} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                    Lanjut ke Verifikasi 2FA
                </button>
            </div>
        </div>
    );
}

function OTPVerificationStep({ onSuccess }: { onSuccess: () => void }) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input
        if (value !== "" && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);

            // Auto close after success
            setTimeout(() => {
                onSuccess();
            }, 2000);
        }, 1500); // 1.5s loading simulation
    };

    const isComplete = otp.every(digit => digit !== "");

    return (
        <div className="text-center space-y-6">
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                    <Shield size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Verifikasi 2FA</h2>
                <p className="text-sm text-gray-500 mt-2">Kode OTP telah dikirim ke email/WhatsApp Anda</p>
            </div>

            {isSuccess && (
                <div className="bg-green-50 border border-green-100 rounded-lg p-3 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <CheckCircle className="text-green-500 shrink-0" size={20} />
                    <div className="text-left">
                        <p className="text-sm font-medium text-green-700">Verifikasi berhasil!</p>
                        <p className="text-xs text-green-600">Menyimpan password baru...</p>
                    </div>
                </div>
            )}

            <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={el => { if (el) inputRefs.current[index] = el }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        disabled={isLoading || isSuccess}
                        className="w-12 h-14 border border-gray-300 rounded-lg text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    />
                ))}
            </div>

            <button
                onClick={handleVerify}
                disabled={!isComplete || isLoading || isSuccess}
                className={cn(
                    "w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
                    isComplete && !isLoading && !isSuccess ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-300 text-white cursor-not-allowed",
                    isSuccess && "bg-blue-600 text-white"
                )}
            >
                {isLoading ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Menunggu verifikasi...</span>
                    </>
                ) : isSuccess ? (
                    <>
                        <CheckCircle size={20} />
                        <span>Terverifikasi!</span>
                    </>
                ) : (
                    "Verifikasi & Ubah Password"
                )}
            </button>
        </div>
    );
}
