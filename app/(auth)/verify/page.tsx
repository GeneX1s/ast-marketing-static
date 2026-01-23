'use client';

import { Shield, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function VerifyPage() {
    const router = useRouter();
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [isLoading, setIsLoading] = useState(false);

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

        if (value !== "" && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        if (newOtp.every(digit => digit !== "") && index === 5) {
            setIsLoading(true);
            setTimeout(() => {
                router.push("/");
            }, 1500);
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 relative">
            {/* Back Button */}
            <Link href="/login" className="absolute top-8 left-8 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft size={16} />
                Kembali ke Login
            </Link>

            <div className="bg-white w-full max-w-[400px] rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-violet-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-blue-500/20">
                    <Shield size={32} />
                </div>

                <h1 className="text-xl font-semibold text-gray-900">Verifikasi 2FA</h1>
                <p className="text-sm text-gray-500 mt-2 px-4">
                    Kode verifikasi telah dikirim ke email/WhatsApp Anda
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                    Login sebagai: Supervisor
                </div>

                <div className="my-8">
                    <p className="text-xs text-gray-400 mb-3 text-left pl-1">Masukkan Kode OTP (6 digit)</p>
                    <div className="flex justify-between gap-1">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={el => { if (el) inputRefs.current[index] = el }}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-11 h-12 border border-gray-200 rounded-xl text-center text-lg font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all caret-blue-500"
                            />
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-4">
                        Kirim ulang kode dalam <span className="text-gray-900 font-medium">58s</span>
                    </p>
                </div>

                <button
                    disabled={isLoading}
                    className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-70"
                >
                    {isLoading ? "Memverifikasi..." : "Verifikasi"}
                </button>

                <p className="mt-6 text-[10px] text-gray-400">
                    Tidak menerima kode? Periksa folder spam atau hubungi admin
                </p>
            </div>
        </div>
    );
}
