'use client';

import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { authenticate } from "@/lib/actions";

export default function LoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [errorMessage, dispatch] = useFormState(authenticate, undefined);

    const handleGoogleLogin = () => {
        // Not implemented yet
        router.push("/verify");
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            {/* Brand Logo */}
            <div className="mb-8 text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 hover:rotate-3 transition-transform">
                    AP
                </div>
                <h1 className="text-xl font-medium text-gray-900">Panel Marketing Internal</h1>
                <p className="text-sm text-gray-500 mt-1">AST PAY</p>
            </div>

            {/* Login Card */}
            <div className="bg-white w-full max-w-[400px] rounded-2xl shadow-sm border border-gray-100 p-8">
                <form action={dispatch} className="space-y-4">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1.5 ml-1">Email / Username</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="nama@astpay.com"
                            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-300"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-gray-500 mb-1.5 ml-1">Kata Sandi</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Masukkan kata sandi"
                                className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-300"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                            <span className="text-xs text-gray-500 group-hover:text-gray-700">Ingat saya</span>
                        </label>
                        <a href="#" className="text-xs text-blue-600 hover:underline">Lupa kata sandi?</a>
                    </div>

                    <div className="flex h-8 items-end space-x-1" aria-live="polite" aria-atomic="true">
                        {errorMessage && (
                            <>
                                <p className="text-sm text-red-500">{errorMessage}</p>
                            </>
                        )}
                    </div>

                    <LoginButton />
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-100"></div>
                    </div>
                    <div className="relative flex justify-center text-xs">
                        <span className="px-2 bg-white text-gray-400">atau masuk dengan</span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                    <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">G</span>
                    Masuk dengan Google
                </button>

            </div>

            <p className="mt-8 text-[10px] text-gray-400">AST PAY Panel Marketing Internal v2.0.0</p>
        </div>
    );
}

function LoginButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            aria-disabled={pending}
            disabled={pending}
            className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-70 mt-2"
        >
            {pending ? "Memuat..." : "Masuk"}
        </button>
    );
}
