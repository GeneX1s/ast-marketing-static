'use client';

import {
    Plus, Search, MessageCircle, CheckCircle, ChevronDown, Send, Calendar
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";

interface TimelineEntry {
    title: string;
    pic: string;
    date: string;
}

interface Prospek {
    id: number;
    name: string;
    phone: string;
    business: string;
    address: string;
    status: string;
    statusColor: string;
    pic: string;
    followup: string;
    timeline: TimelineEntry[];
    catatan: string;
}

const INITIAL_PROSPEKS: Prospek[] = [
    {
        id: 1,
        name: "PT Maju Jaya",
        phone: "081234567890",
        business: "Toko Elektronik Jaya",
        address: "Jl. Sudirman No. 123, Jakarta",
        status: "Negosiasi",
        statusColor: "orange",
        pic: "Siti Rahayu",
        followup: "2024-04-05",
        catatan: "Tertarik fitur split payment",
        timeline: [
            { title: "Dihubungi pertama kali", pic: "Siti Rahayu", date: "2024-04-01" },
            { title: "Demo produk", pic: "Siti Rahayu", date: "2024-04-02" },
            { title: "Negosiasi harga", pic: "Siti Rahayu", date: "2024-04-03" },
        ]
    },
    {
        id: 2,
        name: "Toko Berkah Abadi",
        phone: "081234567891",
        business: "Warung Berkah",
        address: "Jl. Gatot Subroto No. 45, ...",
        status: "Demo",
        statusColor: "yellow",
        pic: "Ahmad Yani",
        followup: "2024-04-05",
        catatan: "",
        timeline: []
    },
    {
        id: 3,
        name: "UD Sejahtera",
        phone: "081234567892",
        business: "Toko Bangunan Sejahtera",
        address: "Jl. Ahmad Yani No. 78, S...",
        status: "Dihubungi",
        statusColor: "blue",
        pic: "Budi Santoso",
        followup: "2024-04-06",
        catatan: "",
        timeline: []
    },
    {
        id: 4,
        name: "CV Karya Mandiri",
        phone: "081234567893",
        business: "Distributor Karya Mandiri",
        address: "Jl. Diponegoro No. 90, S...",
        status: "Closing",
        statusColor: "green",
        pic: "Dewi Lestari",
        followup: "2024-04-07",
        catatan: "",
        timeline: []
    },
    {
        id: 5,
        name: "Warung Subur",
        phone: "081234567894",
        business: "Warung Subur",
        address: "Jl. Veteran No. 12, Yogya...",
        status: "Baru",
        statusColor: "gray",
        pic: "Eko Prasetyo",
        followup: "2024-04-08",
        catatan: "",
        timeline: []
    },
];

const STATUS_OPTIONS = [
    { label: "Baru", color: "gray" },
    { label: "Dihubungi", color: "blue" },
    { label: "Dijadwalkan", color: "purple" },
    { label: "Demo", color: "yellow" },
    { label: "Negosiasi", color: "orange" },
    { label: "Closing", color: "green" },
    { label: "Ditolak", color: "red" },
];

export default function LaporanSalesPage() {
    const [prospeks, setProspeks] = useState<Prospek[]>(INITIAL_PROSPEKS);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("Semua Status");
    const [isTambahModalOpen, setIsTambahModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedProspek, setSelectedProspek] = useState<Prospek | null>(null);
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // Tambah Prospek Form State
    const [newProspek, setNewProspek] = useState({
        name: "",
        phone: "",
        business: "",
        address: "",
        pic: "Siti Rahayu",
        followup: "",
        catatan: "",
    });

    // Detail & Catatan Form State
    const [newCatatan, setNewCatatan] = useState("");
    const [newFollowUpDate, setNewFollowUpDate] = useState("");

    const handleStatusChange = (id: number, newLabel: string) => {
        const option = STATUS_OPTIONS.find(o => o.label === newLabel);
        setProspeks(prev => prev.map(p =>
            p.id === id ? { ...p, status: newLabel, statusColor: option?.color || "gray" } : p
        ));
        setToast({ isVisible: true, message: "Status berhasil diperbarui" });
    };

    const handleOpenDetail = (prospek: Prospek) => {
        setSelectedProspek(prospek);
        setIsDetailModalOpen(true);
        setNewFollowUpDate(prospek.followup);
    };

    const handleAddProspek = (e: React.FormEvent) => {
        e.preventDefault();
        const prospek: Prospek = {
            id: prospeks.length + 1,
            ...newProspek,
            status: "Baru",
            statusColor: "gray",
            timeline: [],
        };
        setProspeks([prospek, ...prospeks]);
        setIsTambahModalOpen(false);
        setNewProspek({
            name: "",
            phone: "",
            business: "",
            address: "",
            pic: "Siti Rahayu",
            followup: "",
            catatan: "",
        });
        setToast({ isVisible: true, message: "Prospek berhasil ditambahkan" });
    };

    const handleKirimCatatan = () => {
        if (!selectedProspek || !newCatatan) return;

        const newEntry: TimelineEntry = {
            title: newCatatan,
            pic: selectedProspek.pic,
            date: new Date().toISOString().split('T')[0],
        };

        setProspeks(prev => prev.map(p => {
            if (p.id === selectedProspek.id) {
                const updated = {
                    ...p,
                    timeline: [...p.timeline, newEntry],
                    followup: newFollowUpDate || p.followup
                };
                setSelectedProspek(updated);
                return updated;
            }
            return p;
        }));

        setNewCatatan("");
        setToast({ isVisible: true, message: "Catatan berhasil ditambahkan" });
    };

    const filteredProspeks = prospeks.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.business.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "Semua Status" || p.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Laporan Sales</h1>
                    <p className="text-gray-500 mt-1">Kelola prospek dan tindak lanjut penjualan</p>
                </div>
                <button
                    onClick={() => setIsTambahModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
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
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="relative w-full md:w-48">
                    <div className="relative">
                        <select
                            className="w-full appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option>Semua Status</option>
                            {STATUS_OPTIONS.map(opt => (
                                <option key={opt.label} value={opt.label}>{opt.label}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>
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
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold">PIC</th>
                                <th className="px-6 py-4 font-semibold">Follow-up</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredProspeks.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.phone}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.business}</td>
                                    <td className="px-6 py-4 text-gray-500">
                                        <div className="truncate max-w-[150px]" title={item.address}>{item.address}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="relative group flex justify-center w-fit mx-auto">
                                            <select
                                                value={item.status}
                                                onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                                className={`appearance-none px-4 py-1.5 rounded-full text-xs font-semibold bg-${item.statusColor}-50 text-${item.statusColor}-700 border border-${item.statusColor}-200 focus:outline-none focus:ring-2 focus:ring-${item.statusColor}-500 pr-8 text-center cursor-pointer hover:bg-${item.statusColor}-100 transition-all min-w-[110px] shadow-sm`}
                                            >
                                                {STATUS_OPTIONS.map(opt => (
                                                    <option key={opt.label} value={opt.label}>{opt.label}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-${item.statusColor}-600 pointer-events-none`} size={14} />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{item.pic}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.followup}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => handleOpenDetail(item)}
                                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                title="Detail & Catatan"
                                            >
                                                <MessageCircle size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(item.id, 'Closing')}
                                                className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                                                title="Tandai Selesai (Closing)"
                                            >
                                                <CheckCircle size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tambah Prospek Modal */}
            <Modal
                isOpen={isTambahModalOpen}
                onClose={() => setIsTambahModalOpen(false)}
                title="Tambah Prospek Baru"
            >
                <form onSubmit={handleAddProspek} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama</label>
                            <input
                                required
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Masukkan nama"
                                value={newProspek.name}
                                onChange={e => setNewProspek({ ...newProspek, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">No HP/WA</label>
                            <input
                                required
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="08xxxxxxx"
                                value={newProspek.phone}
                                onChange={e => setNewProspek({ ...newProspek, phone: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama Usaha</label>
                        <input
                            required
                            type="text"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Masukkan nama usaha"
                            value={newProspek.business}
                            onChange={e => setNewProspek({ ...newProspek, business: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Alamat</label>
                        <textarea
                            required
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            placeholder="Masukkan alamat lengkap"
                            value={newProspek.address}
                            onChange={e => setNewProspek({ ...newProspek, address: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">PIC</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white font-sans"
                                value={newProspek.pic}
                                onChange={e => setNewProspek({ ...newProspek, pic: e.target.value })}
                            >
                                <option>Siti Rahayu</option>
                                <option>Ahmad Yani</option>
                                <option>Budi Santoso</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Follow-up Berikutnya</label>
                            <input
                                required
                                type="date"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newProspek.followup}
                                onChange={e => setNewProspek({ ...newProspek, followup: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Catatan Awal</label>
                        <textarea
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            placeholder="Catatan pertama kontak..."
                            value={newProspek.catatan}
                            onChange={e => setNewProspek({ ...newProspek, catatan: e.target.value })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setIsTambahModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Detail & Catatan Modal */}
            <Modal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                title="Detail & Catatan"
            >
                {selectedProspek && (
                    <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                        {/* Header Info */}
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nama</p>
                                <p className="text-sm font-semibold text-gray-900">{selectedProspek.name}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">No HP/WA</p>
                                <p className="text-sm font-semibold text-gray-900">{selectedProspek.phone}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nama Usaha</p>
                                <p className="text-sm font-medium text-gray-700">{selectedProspek.business}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">PIC</p>
                                <p className="text-sm font-medium text-gray-700">{selectedProspek.pic}</p>
                            </div>
                            <div className="col-span-2 border-t border-gray-200 pt-3 mt-1">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Alamat</p>
                                <p className="text-xs text-gray-600 leading-relaxed">{selectedProspek.address}</p>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                                Timeline Follow-up
                                <div className="h-px flex-1 bg-gray-100"></div>
                            </h3>
                            <div className="space-y-2 relative pl-4 border-l-2 border-blue-50 ml-1">
                                {selectedProspek.timeline.length > 0 ? (
                                    selectedProspek.timeline.map((item, idx) => (
                                        <div key={idx} className="relative pb-4">
                                            <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                                                    <p className="text-[10px] text-gray-500">oleh {item.pic}</p>
                                                </div>
                                                <p className="text-[10px] font-mono text-gray-400">{item.date}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-400 italic">Belum ada riwayat follow-up</p>
                                )}
                            </div>
                        </div>

                        {/* Catatan section from image */}
                        {selectedProspek.catatan && (
                            <div className="space-y-2">
                                <h3 className="text-[10px] font-bold text-gray-500 uppercase text-xs uppercase font-semibold">Catatan</h3>
                                <div className="p-3 bg-yellow-50/50 border border-yellow-100 rounded-lg text-sm text-gray-700 italic">
                                    "{selectedProspek.catatan}"
                                </div>
                            </div>
                        )}

                        {/* Form Tambah Catatan */}
                        <div className="pt-4 border-t border-gray-100 space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-900 uppercase tracking-wider text-xs font-semibold">Tambah Catatan Baru</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Tulis catatan follow-up..."
                                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={newCatatan}
                                        onChange={e => setNewCatatan(e.target.value)}
                                    />
                                    <button
                                        onClick={handleKirimCatatan}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 group shadow-sm active:scale-95"
                                    >
                                        <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        Kirim
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-900 uppercase tracking-wider text-xs font-semibold">Follow-up Berikutnya</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input
                                        type="date"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                        value={newFollowUpDate}
                                        onChange={e => setNewFollowUpDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
