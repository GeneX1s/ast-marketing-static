'use client';

import {
    Plus, Search, Eye, UserPlus, Trash2, CheckCircle
} from "lucide-react";

export default function PengajuanPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Form Pengajuan</h1>
                    <p className="text-gray-500 mt-1">Kelola pengajuan merchant baru</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                    <Plus size={16} />
                    Tambah Pengajuan
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari nama, usaha, atau NIK..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="relative w-full md:w-48">
                    <select className="w-full appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                        <option>Semua Status</option>
                        <option>Perlu Verifikasi</option>
                        <option>Diterima</option>
                        <option>Disetujui</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nama</th>
                                <th className="px-6 py-4 font-semibold">No HP/WA</th>
                                <th className="px-6 py-4 font-semibold">Nama Usaha</th>
                                <th className="px-6 py-4 font-semibold">NIK</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Ditugaskan ke</th>
                                <th className="px-6 py-4 font-semibold">Tanggal</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[
                                { name: "PT Maju Jaya", phone: "081234567890", business: "Toko Elektronik Jaya", nik: "3174012345678901", status: "Perlu Verifikasi", statusColor: "yellow", assigned: "-", date: "2024-04-03" },
                                { name: "Toko Berkah Abadi", phone: "081234567891", business: "Warung Berkah", nik: "3273012345678902", status: "Diterima", statusColor: "green", assigned: "Siti Rahayu", date: "2024-04-02" },
                                { name: "UD Sejahtera", phone: "081234567892", business: "Toko Bangunan Sejahtera", nik: "3578012345678903", status: "Disetujui", statusColor: "blue", assigned: "Ahmad Yani", date: "2024-04-01" },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.phone}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.business}</td>
                                    <td className="px-6 py-4 text-gray-500 font-mono text-xs">{item.nik}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-${item.statusColor}-50 text-${item.statusColor}-700 border border-${item.statusColor}-100`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{item.assigned}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.date}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Lihat Detail">
                                                <Eye size={16} />
                                            </button>
                                            <button className="p-1.5 text-green-600 hover:bg-green-50 rounded" title="Tugaskan">
                                                <UserPlus size={16} />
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
