'use client';

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, User, Settings, LogOut } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { logout } from "@/lib/actions";

// Mock Data - structured for easy API replacement
// In the future, replace this with a fetch call
const INITIAL_NOTIFICATIONS = [
    {
        id: "1",
        message: "Kampanye \"Promo Lebaran\" terjadwal hari ini pukul 10:00",
        time: "5 menit lalu",
        isRead: false,
    },
    {
        id: "2",
        message: "Pengajuan baru dari PT Maju Jaya perlu verifikasi",
        time: "15 menit lalu",
        isRead: false,
    },
    {
        id: "3",
        message: "Follow-up sales untuk Toko Berkah jatuh tempo hari ini",
        time: "1 jam lalu",
        isRead: false,
    },
    {
        id: "4",
        message: "Kode referral REF-2024 mencapai 50 pendaftar",
        time: "2 jam lalu",
        isRead: true,
    },
    {
        id: "5",
        message: "Campaign posting Instagram berhasil dijalankan",
        time: "3 jam lalu",
        isRead: true,
    }
];

interface HeaderProps {
    user: {
        name: string | null;
        email: string | null;
        role?: {
            name: string | null;
        } | null;
    } | undefined;
}

export function Header({ user }: HeaderProps) {
    const router = useRouter();
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleMarkAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLogout = async () => {
        setIsLogoutModalOpen(false);
        await logout();
        router.refresh(); // Added this line to refresh the page after logout
    };

    // Derived User State
    const userName = user?.name || "Pengguna";
    const userEmail = user?.email || "";
    const userRole = user?.role?.name || "Staff";
    const userInitials = userName.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 fixed top-0 left-64 right-0 z-50">
            <div className="flex-1 max-w-xl relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Search size={20} />
                </div>
                <input
                    type="text"
                    placeholder="Cari kampanye, prospek, atau apa saja..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>

            <div className="flex items-center gap-6">
                {/* Notification Bell */}
                <div className="relative">
                    <button
                        onClick={toggleDropdown}
                        className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors outline-none"
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border border-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <>
                            {/* Backdrop to close when clicking outside */}
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsDropdownOpen(false)}
                            />

                            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
                                    <h3 className="font-semibold text-gray-900">Notifikasi</h3>
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={handleMarkAllAsRead}
                                            className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
                                        >
                                            Tandai semua dibaca
                                        </button>
                                    )}
                                </div>

                                <div className="max-h-[320px] overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center text-gray-500 text-sm">
                                            Tidak ada notifikasi
                                        </div>
                                    ) : (
                                        notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors relative flex gap-3 ${!notification.isRead ? 'bg-blue-50/30' : ''
                                                    }`}
                                            >
                                                <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${!notification.isRead ? 'bg-blue-600' : 'bg-transparent'
                                                    }`}
                                                />
                                                <div>
                                                    <p className={`text-sm ${!notification.isRead ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                                                        {notification.message}
                                                    </p>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {notification.time}
                                                    </p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
                                    <button className="text-xs text-blue-600 font-medium hover:underline">
                                        Lihat semua notifikasi
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors text-left"
                    >
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
                            {userInitials}
                        </div>
                        <div className="text-sm">
                            <p className="font-medium text-gray-900 leading-none">{userName}</p>
                            <p className="text-xs text-gray-500 mt-1">{userRole}</p>
                        </div>
                    </button>

                    {isProfileOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setIsProfileOpen(false)}
                            />
                            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden py-1">
                                <div className="px-4 py-3 border-b border-gray-100">
                                    <p className="font-medium text-gray-900">{userName}</p>
                                    <p className="text-xs text-gray-500">{userEmail}</p>
                                    <p className="text-xs text-blue-600 mt-1 font-medium">{userRole}</p>
                                </div>

                                <Link href="/profil" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 bg-white w-full">
                                    <User size={16} />
                                    Profil
                                </Link>
                                <Link href="/pengaturan" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                                    <Settings size={16} />
                                    Pengaturan Akun
                                </Link>

                                <div className="border-t border-gray-100 mt-1">
                                    <button
                                        onClick={() => {
                                            setIsProfileOpen(false);
                                            setIsLogoutModalOpen(true);
                                        }}
                                        className="flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                                    >
                                        <LogOut size={16} />
                                        Keluar (Logout)
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Logout Confirmation Modal */}
            <Modal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                title=" "
            >
                <div className="text-center pt-2 pb-6">
                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 mx-auto mb-4">
                        <LogOut size={24} className="ml-1" />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-900">Konfirmasi Keluar</h2>
                    <p className="text-sm text-gray-500 mt-1 mb-6">Yakin ingin keluar dari akun?</p>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsLogoutModalOpen(false)}
                            className="flex-1 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                        >
                            Ya, Keluar
                        </button>
                    </div>
                </div>
            </Modal>
        </header>
    );
}
