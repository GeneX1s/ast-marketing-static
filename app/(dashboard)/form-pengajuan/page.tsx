'use client';

import {
    Plus, Search, Eye, UserPlus, Trash2, ChevronDown, AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";

interface Submission {
    id: number;
    name: string;
    phone: string;
    business: string;
    nik: string;
    address: string;
    status: string;
    statusColor: string;
    assigned: string;
    date: string;
}

const INITIAL_SUBMISSIONS: Submission[] = [
    { id: 1, name: "PT Maju Jaya", phone: "081234567890", business: "Toko Elektronik Jaya", nik: "3174012345678901", address: "Jl. Sudirman No. 123, Jakarta", status: "Diterima", statusColor: "green", assigned: "Ahmad Yani", date: "2024-04-03" },
    { id: 2, name: "Toko Berkah Abadi", phone: "081234567891", business: "Warung Berkah", nik: "3273012345678902", address: "Jl. Gatot Subroto No. 45, Bandung", status: "Perlu Verifikasi", statusColor: "yellow", assigned: "Siti Rahayu", date: "2024-04-02" },
    { id: 3, name: "UD Sejahtera", phone: "081234567892", business: "Toko Bangunan Sejahtera", nik: "3578012345678903", address: "Jl. Ahmad Yani No. 78, Surabaya", status: "Disetujui", statusColor: "blue", assigned: "Ahmad Yani", date: "2024-01-01" },
];

const STATUS_OPTIONS = [
    { label: "Diterima", color: "green" },
    { label: "Perlu Verifikasi", color: "yellow" },
    { label: "Ditolak", color: "red" },
    { label: "Disetujui", color: "blue" },
];

const STAFF_OPTIONS = [
    "Siti Rahayu",
    "Ahmad Yani",
    "Budi Santoso",
    "Dewi Lestari",
    "Eko Prasetyo",
];

export default function PengajuanPage() {
    const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("Semua Status");
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // Modals state
    const [isTambahModalOpen, setIsTambahModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

    // Form states
    const [newSubmission, setNewSubmission] = useState({
        name: "",
        phone: "",
        business: "",
        nik: "",
        address: "",
    });

    const handleStatusChange = (id: number, newLabel: string) => {
        const option = STATUS_OPTIONS.find(o => o.label === newLabel);
        setSubmissions(prev => prev.map(s =>
            s.id === id ? { ...s, status: newLabel, statusColor: option?.color || "gray" } : s
        ));
        setToast({ isVisible: true, message: "Status berhasil diperbarui" });
    };

    const handleAssignStaff = (staff: string) => {
        if (!selectedSubmission) return;
        setSubmissions(prev => prev.map(s =>
            s.id === selectedSubmission.id ? { ...s, assigned: staff } : s
        ));
        setIsAssignModalOpen(false);
        setToast({ isVisible: true, message: "Pengajuan berhasil ditugaskan" });
    };

    const handleDelete = () => {
        if (!selectedSubmission) return;
        setSubmissions(prev => prev.filter(s => s.id !== selectedSubmission.id));
        setIsDeleteModalOpen(false);
        setToast({ isVisible: true, message: "Pengajuan berhasil dihapus" });
    };

    const handleAddSubmission = (e: React.FormEvent) => {
        e.preventDefault();
        const submission: Submission = {
            id: Date.now(),
            ...newSubmission,
            status: "Perlu Verifikasi",
            statusColor: "yellow",
            assigned: "-",
            date: new Date().toISOString().split('T')[0],
        };
        setSubmissions([submission, ...submissions]);
        setIsTambahModalOpen(false);
        setNewSubmission({ name: "", phone: "", business: "", nik: "", address: "" });
        setToast({ isVisible: true, message: "Pengajuan berhasil ditambahkan" });
    };

    const filteredSubmissions = submissions.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.business.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.nik.includes(searchQuery);
        const matchesStatus = statusFilter === "Semua Status" || s.status === statusFilter;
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
                    <h1 className="text-2xl font-bold text-gray-900">Form Pengajuan</h1>
                    <p className="text-gray-500 mt-1">Kelola pengajuan merchant baru</p>
                </div>
                <button
                    onClick={() => setIsTambahModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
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
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="relative w-full md:w-48">
                    <div className="relative">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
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
                                <th className="px-6 py-4 font-semibold">NIK</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold">Ditugaskan ke</th>
                                <th className="px-6 py-4 font-semibold">Tanggal</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredSubmissions.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.phone}</td>
                                    <td className="px-6 py-4 text-gray-600">{item.business}</td>
                                    <td className="px-6 py-4 text-gray-500 font-mono text-xs">{item.nik}</td>
                                    <td className="px-6 py-4">
                                        <div className="relative group flex justify-center w-fit mx-auto">
                                            <select
                                                value={item.status}
                                                onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                                className={`appearance-none px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-${item.statusColor}-50 text-${item.statusColor}-700 border border-${item.statusColor}-200 focus:outline-none focus:ring-2 focus:ring-${item.statusColor}-500 pr-8 text-center cursor-pointer hover:bg-${item.statusColor}-100 transition-all min-w-[130px] shadow-sm`}
                                            >
                                                {STATUS_OPTIONS.map(opt => (
                                                    <option key={opt.label} value={opt.label}>{opt.label}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-${item.statusColor}-600 pointer-events-none`} size={12} />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 font-medium">{item.assigned}</td>
                                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.date}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => { setSelectedSubmission(item); setIsDetailModalOpen(true); }}
                                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                title="Lihat Detail"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={() => { setSelectedSubmission(item); setIsAssignModalOpen(true); }}
                                                className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                                                title="Tugaskan Staff"
                                            >
                                                <UserPlus size={18} />
                                            </button>
                                            <button
                                                onClick={() => { setSelectedSubmission(item); setIsDeleteModalOpen(true); }}
                                                className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                                                title="Hapus"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Detail Modal */}
            <Modal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                title="Detail Pengajuan"
            >
                {selectedSubmission && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nama Pemilik</p>
                                <p className="text-sm font-semibold text-gray-900">{selectedSubmission.name}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">No HP/WA</p>
                                <p className="text-sm font-semibold text-gray-900">{selectedSubmission.phone}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nama Usaha</p>
                                <p className="text-sm font-medium text-gray-800">{selectedSubmission.business}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">NIK</p>
                                <p className="text-sm font-mono text-gray-800">{selectedSubmission.nik}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Alamat</p>
                                <p className="text-sm text-gray-700">{selectedSubmission.address}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</p>
                                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-${selectedSubmission.statusColor}-50 text-${selectedSubmission.statusColor}-700 border border-${selectedSubmission.statusColor}-100 mt-1`}>
                                    {selectedSubmission.status}
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ditugaskan ke</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1">{selectedSubmission.assigned}</p>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={() => setIsDetailModalOpen(false)}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Assign Modal */}
            <Modal
                isOpen={isAssignModalOpen}
                onClose={() => setIsAssignModalOpen(false)}
                title="Tugaskan ke Staff"
            >
                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                    {STAFF_OPTIONS.map(staff => (
                        <button
                            key={staff}
                            onClick={() => handleAssignStaff(staff)}
                            className="w-full text-left px-4 py-3 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
                        >
                            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">{staff}</span>
                            <div className="w-5 h-5 rounded-full border border-gray-200 group-hover:border-blue-500 flex items-center justify-center">
                                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 scale-0 group-hover:scale-100 transition-transform" />
                            </div>
                        </button>
                    ))}
                </div>
            </Modal>

            {/* Delete Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Hapus Pengajuan"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-lg border border-red-100">
                        <AlertTriangle size={24} className="shrink-0" />
                        <p className="text-sm font-medium">Apakah Anda yakin ingin menghapus pengajuan ini? Tindakan ini tidak dapat dibatalkan.</p>
                    </div>
                    {selectedSubmission && (
                        <p className="text-sm text-gray-600 text-center">
                            Menghapus pengajuan: <span className="font-bold text-gray-900">{selectedSubmission.name}</span>
                        </p>
                    )}
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleDelete}
                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm"
                        >
                            Hapus
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Tambah Modal */}
            <Modal
                isOpen={isTambahModalOpen}
                onClose={() => setIsTambahModalOpen(false)}
                title="Tambah Pengajuan Baru"
            >
                <form onSubmit={handleAddSubmission} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Nama Pemilik</label>
                            <input
                                required
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="..."
                                value={newSubmission.name}
                                onChange={e => setNewSubmission({ ...newSubmission, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">No HP/WA</label>
                            <input
                                required
                                type="text"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="..."
                                value={newSubmission.phone}
                                onChange={e => setNewSubmission({ ...newSubmission, phone: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Nama Usaha</label>
                        <input
                            required
                            type="text"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="..."
                            value={newSubmission.business}
                            onChange={e => setNewSubmission({ ...newSubmission, business: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">NIK</label>
                        <input
                            required
                            type="text"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="..."
                            value={newSubmission.nik}
                            onChange={e => setNewSubmission({ ...newSubmission, nik: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Alamat</label>
                        <textarea
                            required
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            placeholder="..."
                            value={newSubmission.address}
                            onChange={e => setNewSubmission({ ...newSubmission, address: e.target.value })}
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
        </div>
    );
}
