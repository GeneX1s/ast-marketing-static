'use client';

import {
    Plus, Search, Filter, MessageCircle, CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function LaporanSalesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Laporan Sales</h1>
                    <p className="text-gray-500 mt-1">Kelola prospek dan tindak lanjut penjualan</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                    <Plus size={16} />
                    Tambah Prospek
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari prospek..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="relative w-full md:w-48">
                    <select className="w-full appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                        <option>Semua Status</option>
                        <option>Baru</option>
                        <option>Negosiasi</option>
                        <option>Demo</option>
                        <option>Closing</option>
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
                                <th className="px-6 py-4 font-semibold">Alamat</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">PIC</th>
                                <th className="px-6 py-4 font-semibold">Follow-up</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[
                                { name: "PT Maju Jaya", phone: "081234567890", business: "Toko Elektronik Jaya", address: "Jl. Sudirman No. 123, Jak...", status: "Negosiasi", statusColor: "orange", pic: "Siti Rahayu", followup: "2024-04-05" },
                                { name: "Toko Berkah Abadi", phone: "081234567891", business: "Warung Berkah", address: "Jl. Gatot Subroto No. 45, ...", status: "Demo", statusColor: "yellow", pic: "Ahmad Yani", followup: "2024-04-05" },
                                { name: "UD Sejahtera", phone: "081234567892", business: "Toko Bangunan Sejahtera", address: "Jl. Ahmad Yani No. 78, S...", status: "Dihubungi", statusColor: "blue", pic: "Budi Santoso", followup: "2024-04-06" },
                                { name: "CV Karya Mandiri", phone: "081234567893", business: "Distributor Karya Mandiri", address: "Jl. Diponegoro No. 90, S...", status: "Closing", statusColor: "green", pic: "Dewi Lestari", followup: "2024-04-07" },
                                { name: "Warung Subur", phone: "081234567894", business: "Warung Subur", address: "Jl. Veteran No. 12, Yogya...", status: "Baru", statusColor: "gray", pic: "Eko Prasetyo", followup: "2024-04-08" },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.phone}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.business}</td>
                                    <td className="px-6 py-4 text-gray-500 truncate max-w-[150px]">{item.address}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-${item.statusColor}-50 text-${item.statusColor}-700 border border-${item.statusColor}-100`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{item.pic}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.followup}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Chat WhatsApp">
                                                <MessageCircle size={16} />
                                            </button>
                                            <button className="p-1.5 text-green-600 hover:bg-green-50 rounded" title="Tandai Selesai">
                                                <CheckCircle size={16} />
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
