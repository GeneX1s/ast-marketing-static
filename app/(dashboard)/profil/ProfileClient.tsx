'use client';

import {
    Mail, Phone, Calendar, ArrowLeft, MapPin, User as UserIcon
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { useRouter } from "next/navigation";

interface ProfileClientProps {
    user: {
        name: string | null;
        email: string | null;
        phone_number: string | null;
        address: string | null;
        createdAt: Date;
        role?: {
            name: string | null;
        } | null;
    };
}

export default function ProfileClient({ user }: ProfileClientProps) {
    const router = useRouter();

    // Format date
    const formattedDate = new Date(user.createdAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const [profile, setProfile] = useState({
        name: user.name || "",
        role: user.role?.name || "Staff",
        email: user.email || "",
        phone: user.phone_number || "-",
        location: user.address || "-",
        joined: formattedDate
    });

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [formData, setFormData] = useState({ ...profile });

    const handleSave = () => {
        // TODO: Implement server action to update profile
        setProfile(formData);
        setIsEditModalOpen(false);
        setShowToast(true);
        router.refresh();
    };

    const userInitials = profile.name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);

    return (
        <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft size={16} />
                Kembali ke Dashboard
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-gray-900">Profil Saya</h1>
                <p className="text-gray-500 mt-1">Informasi akun dan data pribadi Anda</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-medium">
                        {userInitials}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
                        <p className="text-gray-500">{profile.role}</p>
                        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                            {profile.role}
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => {
                        setFormData(profile);
                        setIsEditModalOpen(true);
                    }}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Edit Profil
                </button>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
                <h3 className="font-semibold text-gray-900 mb-6">Informasi Kontak</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Email</p>
                            <p className="font-medium text-gray-900">{profile.email}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-green-50 rounded-lg text-green-600">
                            <Phone size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">No. Telepon</p>
                            <p className="font-medium text-gray-900">{profile.phone}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Lokasi</p>
                            <p className="font-medium text-gray-900">{profile.location}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                            <Calendar size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Bergabung Sejak</p>
                            <p className="font-medium text-gray-900">{profile.joined}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Profil"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nama Lengkap
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            No. Telepon
                        </label>
                        <input
                            type="text"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Lokasi
                        </label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            onClick={() => setIsEditModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                        >
                            Simpan Perubahan
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Success Toast */}
            <Toast
                message="Profil berhasil diperbarui"
                isVisible={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}
