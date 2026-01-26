'use client';

import { Shield, Lock, Smartphone, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [passwordStep, setPasswordStep] = useState<'input' | 'otp'>('input');
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    const handlePasswordSubmit = () => {
        if (is2FAEnabled) setPasswordStep('otp');
        else {
            setIsPasswordModalOpen(false);
            setToast({ isVisible: true, message: "Password berhasil diubah" });
        }
    };

    const handleOTPSuccess = () => {
        setIsPasswordModalOpen(false);
        setToast({ isVisible: true, message: "Password berhasil diubah" });
    };

    return (
        <div className="space-y-6">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />

            <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft size={16} />
                Kembali ke Dashboard
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">Pengaturan Akun</h1>
                <p className="text-gray-500 mt-1">Kelola keamanan dan preferensi akun Anda</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                        <Shield size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Keamanan Akun</h2>
                        <p className="text-gray-500 text-sm">Kelola password dan keamanan login</p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Lock size={20} className="text-gray-400" />
                            <div>
                                <h3 className="text-sm font-medium text-gray-900">Ubah Password</h3>
                                <p className="text-xs text-gray-500">Terakhir diperbarui 30 hari lalu</p>
                            </div>
                        </div>
                        <button
                            onClick={() => { setPasswordStep('input'); setIsPasswordModalOpen(true); }}
                            className="px-4 py-2 border border-blue-200 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
                        >
                            Ubah
                        </button>
                    </div>
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Smartphone size={20} className="text-gray-400" />
                            <div>
                                <h3 className="text-sm font-medium text-gray-900">Autentikasi 2 Faktor (2FA)</h3>
                                <p className="text-xs text-gray-500">Gunakan OTP untuk verifikasi login tambahan</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                                className={cn(
                                    "w-11 h-6 rounded-full transition-colors relative",
                                    is2FAEnabled ? "bg-green-500" : "bg-gray-200"
                                )}
                            >
                                <div className={cn(
                                    "w-4 h-4 bg-white rounded-full absolute top-1 transition-all",
                                    is2FAEnabled ? "right-1" : "left-1"
                                )} />
                            </button>
                            <span className="text-sm font-medium text-gray-600">{is2FAEnabled ? "Aktif" : "Nonaktif"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <Modal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} title={passwordStep === 'input' ? "Ubah Password" : " "}>
                {passwordStep === 'input' ? (
                    <div className="space-y-4 pt-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password Saat Ini</label>
                            <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
                            <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button onClick={() => setIsPasswordModalOpen(false)} className="flex-1 px-4 py-2 border rounded-lg text-sm text-gray-600">Batal</button>
                            <button onClick={handlePasswordSubmit} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">Simpan</button>
                        </div>
                    </div>
                ) : (
                    <OTPVerificationStep onSuccess={handleOTPSuccess} />
                )}
            </Modal>
        </div>
    );
}

function OTPVerificationStep({ onSuccess }: { onSuccess: () => void }) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => { inputRefs.current[0]?.focus(); }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value !== "" && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) inputRefs.current[index - 1]?.focus();
    };

    const handleVerify = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setTimeout(() => { onSuccess(); }, 1500);
        }, 1200);
    };

    const isComplete = otp.every(digit => digit !== "");

    return (
        <div className="text-center space-y-6 pb-4">
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4 shadow-inner">
                    <Shield size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Verifikasi 2FA</h2>
                <p className="text-sm text-gray-500 mt-2">Kode OTP telah dikirim ke email/WhatsApp Anda</p>
            </div>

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
                        className="w-10 h-12 border border-gray-300 rounded-lg text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all shadow-sm"
                    />
                ))}
            </div>

            <button
                onClick={handleVerify}
                disabled={!isComplete || isLoading || isSuccess}
                className={cn(
                    "w-full py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2",
                    isComplete && !isLoading && !isSuccess ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-300 text-white cursor-not-allowed",
                    isSuccess && "bg-green-600"
                )}
            >
                {isLoading ? "Verifying..." : isSuccess ? <CheckCircle size={20} /> : "Verify"}
            </button>
        </div>
    );
}
