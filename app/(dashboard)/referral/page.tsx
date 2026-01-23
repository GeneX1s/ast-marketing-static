'use client';

import {
    Plus, Search, Copy, Edit, Trash2, ToggleRight, ToggleLeft
} from "lucide-react";

export default function ReferralPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Referral</h1>
                    <p className="text-gray-500 mt-1">Kelola kode referral dan komisi</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                    <Plus size={16} />
                    Buat Kode Referral
                </button>
            </div>

            {/* Search */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari recruiter atau kode..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Recruiter/Tim</th>
                                <th className="px-6 py-4 font-semibold">Kode Referral</th>
                                <th className="px-6 py-4 font-semibold">Skema Komisi</th>
                                <th className="px-6 py-4 font-semibold text-center">Total Pendaftar</th>
                                <th className="px-6 py-4 font-semibold text-center text-green-600">Aktif</th>
                                <th className="px-6 py-4 font-semibold">Komisi Terhitung</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[
                                { recruiter: "Tim Marketing A", code: "REF-MARKA-2024", scheme: "Rp 50.000 per signup", total: 156, active: 142, commission: "Rp 7.800.000", status: true },
                                { recruiter: "Budi Santoso", code: "REF-BUDI-2024", scheme: "5% dari transaksi", total: 89, active: 78, commission: "Rp 4.450.000", status: true },
                                { recruiter: "Siti Rahayu", code: "REF-SITI-2024", scheme: "Rp 75.000 per signup", total: 45, active: 40, commission: "Rp 3.375.000", status: true },
                                { recruiter: "Partnership XYZ", code: "REF-XYZ-2024", scheme: "10% dari transaksi", total: 12, active: 10, commission: "Rp 1.200.000", status: false },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.recruiter}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="bg-gray-100 px-2 py-1 rounded font-mono text-xs">{item.code}</span>
                                            <button className="text-gray-400 hover:text-blue-600" title="Salin Kode">
                                                <Copy size={14} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{item.scheme}</td>
                                    <td className="px-6 py-4 text-center">{item.total}</td>
                                    <td className="px-6 py-4 text-center text-green-600 font-medium">{item.active}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.commission}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className={item.status ? "text-green-500" : "text-gray-300"}>
                                            <ToggleRight size={28} className={!item.status ? "rotate-180" : ""} />
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                                                <Edit size={16} />
                                            </button>
                                            <button className="p-1.5 text-red-600 hover:bg-red-50 rounded">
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
