'use client';

import {
    Plus, Search, Edit, Power, Trash2, Shield, User, Activity, Lock
} from "lucide-react";

export default function PengaturanSistemPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
                <p className="text-gray-500 mt-1">Kelola user, perizinan, security, dan activity log</p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-blue-600 text-blue-600 font-medium text-sm">
                    <User size={18} />
                    Manajemen User
                </button>
                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">
                    <Shield size={18} />
                    Perizinan
                </button>
                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">
                    <Lock size={18} />
                    Keamanan
                </button>
                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">
                    <Activity size={18} />
                    Log Aktivitas
                </button>
            </div>

            {/* Content Area - Manajemen User */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-sm font-semibold text-gray-900">Kelola akses user dan role</h2>
                    </div>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                        <Plus size={16} />
                        Tambah User
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nama</th>
                                <th className="px-6 py-4 font-semibold">Email</th>
                                <th className="px-6 py-4 font-semibold">Role</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[
                                { name: "Budi Santoso", email: "budi.santoso@astpay.com", role: "Supervisor", isActive: true },
                                { name: "Siti Rahayu", email: "siti.rahayu@astpay.com", role: "Staff Sales", isActive: true },
                                { name: "Ahmad Yani", email: "ahmad.yani@astpay.com", role: "Staff Sales", isActive: true },
                                { name: "Dewi Lestari", email: "dewi.lestari@astpay.com", role: "Staff Sales", isActive: true },
                                { name: "Eko Prasetyo", email: "eko.prasetyo@astpay.com", role: "Staff Sales", isActive: false },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${item.role === 'Supervisor' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'
                                            }`}>
                                            {item.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${item.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {item.isActive ? 'Aktif' : 'Nonaktif'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Edit">
                                                <Edit size={16} />
                                            </button>
                                            <button className={`px-2 py-1 text-xs border rounded transition-colors ${item.isActive ? "text-red-600 border-red-200 hover:bg-red-50" : "text-green-600 border-green-200 hover:bg-green-50"
                                                }`}>
                                                {item.isActive ? "Nonaktifkan" : "Aktifkan"}
                                            </button>
                                            <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Hapus">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
