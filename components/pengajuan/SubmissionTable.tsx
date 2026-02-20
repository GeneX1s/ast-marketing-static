'use client';

import {
    Plus, Search, Eye, UserPlus, Trash2, ChevronDown, AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { createPengajuan, updatePengajuanStatus, assignPengajuanStaff, deletePengajuan } from "@/lib/actions";

interface Submission {
    id: number;
    name: string | null;
    phone_number: string | null;
    email: string | null;
    status: string | null;
    nik: string | null;
    address: string | null;
    business_id: number | null;
    pic_id: number | null;
    createdAt: Date;
    business?: {
        name: string | null;
    } | null;
}

interface User {
    id: number;
    name: string | null;
    email: string;
}

const STATUS_OPTIONS = [
    { label: "Pending", color: "yellow" },
    { label: "Diterima", color: "green" },
    { label: "Perlu Verifikasi", color: "yellow" },
    { label: "Ditolak", color: "red" },
    { label: "Disetujui", color: "blue" },
];

export default function SubmissionTable({
    initialSubmissions,
    userList
}: {
    initialSubmissions: any[],
    userList: User[]
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("Semua Status");
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // Modals state
    const [isTambahModalOpen, setIsTambahModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState<any | null>(null);

    // Form states
    const [newSubmission, setNewSubmission] = useState({
        name: "",
        phone_number: "",
        email: "",
        business_id: "",
        nik: "",
        address: "",
    });

    const getStatusColor = (status: string | null) => {
        const option = STATUS_OPTIONS.find(o => o.label === status);
        return option?.color || "gray";
    };

    const handleStatusChange = async (id: number, newLabel: string) => {
        const res = await updatePengajuanStatus(id, newLabel);
        if (res.success) {
            setToast({ isVisible: true, message: "Status berhasil diperbarui" });
        } else {
            setToast({ isVisible: true, message: "Gagal memperbarui status" });
        }
    };

    const handleAssignUser = async (userId: number) => {
        if (!selectedSubmission) return;
        const res = await assignPengajuanStaff(selectedSubmission.id, userId);
        if (res.success) {
            setIsAssignModalOpen(false);
            setToast({ isVisible: true, message: "Pengajuan berhasil ditugaskan" });
        } else {
            setToast({ isVisible: true, message: "Gagal menugaskan pengajuan" });
        }
    };

    const handleDelete = async () => {
        if (!selectedSubmission) return;
        const res = await deletePengajuan(selectedSubmission.id);
        if (res.success) {
            setIsDeleteModalOpen(false);
            setToast({ isVisible: true, message: "Pengajuan berhasil dihapus" });
        } else {
            setToast({ isVisible: true, message: "Gagal menghapus pengajuan" });
        }
    };

    const handleAddSubmission = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await createPengajuan({
            ...newSubmission,
            business_id: newSubmission.business_id ? parseInt(newSubmission.business_id) : undefined
        });

        if (res.success) {
            setIsTambahModalOpen(false);
            setNewSubmission({ name: "", phone_number: "", email: "", business_id: "", nik: "", address: "" });
            setToast({ isVisible: true, message: "Pengajuan berhasil ditambahkan" });
        } else {
            setToast({ isVisible: true, message: "Gagal menambahkan pengajuan" });
        }
    };

    const filteredSubmissions = initialSubmissions.filter((s: any) => {
        const nameMatch = s.name?.toLowerCase().includes(searchQuery.toLowerCase());
        const businessMatch = s.business?.name?.toLowerCase().includes(searchQuery.toLowerCase());
        const nikMatch = s.nik?.includes(searchQuery);
        const matchesSearch = nameMatch || businessMatch || nikMatch;
        const matchesStatus = statusFilter === "Semua Status" || s.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getUserName = (userId: number | null) => {
        if (!userId) return "-";
        const user = userList.find(u => u.id === userId);
        return user?.name || "-";
    };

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
                            {filteredSubmissions.length > 0 ? (
                                filteredSubmissions.map((item) => {
                                    const statusColor = getStatusColor(item.status);
                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                            <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.phone_number}</td>
                                            <td className="px-6 py-4 text-gray-600">{item.business?.name || "-"}</td>
                                            <td className="px-6 py-4 text-gray-500 font-mono text-xs">{item.nik}</td>
                                            <td className="px-6 py-4">
                                                <div className="relative group flex justify-center w-fit mx-auto">
                                                    <select
                                                        value={item.status || "Pending"}
                                                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                                        className={`appearance-none px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-${statusColor}-50 text-${statusColor}-700 border border-${statusColor}-200 focus:outline-none focus:ring-2 focus:ring-${statusColor}-500 pr-8 text-center cursor-pointer hover:bg-${statusColor}-100 transition-all min-w-[130px] shadow-sm`}
                                                    >
                                                        {STATUS_OPTIONS.map(opt => (
                                                            <option key={opt.label} value={opt.label}>{opt.label}</option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-${statusColor}-600 pointer-events-none`} size={12} />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600 font-medium">{getUserName(item.pic_id)}</td>
                                            <td className="px-6 py-4 text-gray-600 font-mono text-xs">
                                                {new Date(item.createdAt).toLocaleDateString('id-ID')}
                                            </td>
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
                                                        title="Tugaskan User"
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
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={8} className="px-6 py-10 text-center text-gray-500 italic">
                                        Tidak ada data pengajuan.
                                    </td>
                                </tr>
                            )}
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
                                <p className="text-sm font-semibold text-gray-900">{selectedSubmission.phone_number}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nama Usaha</p>
                                <p className="text-sm font-medium text-gray-800">{selectedSubmission.business?.name || "-"}</p>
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
                                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-${getStatusColor(selectedSubmission.status)}-50 text-${getStatusColor(selectedSubmission.status)}-700 border border-${getStatusColor(selectedSubmission.status)}-100 mt-1`}>
                                    {selectedSubmission.status || "Pending"}
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ditugaskan ke</p>
                                <p className="text-sm font-semibold text-gray-900 mt-1">{getUserName(selectedSubmission.pic_id)}</p>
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
                title="Tugaskan ke User"
            >
                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                    {userList.map(user => (
                        <button
                            key={user.id}
                            onClick={() => handleAssignUser(user.id)}
                            className="w-full text-left px-4 py-3 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
                        >
                            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">{user.name}</span>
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
                                value={newSubmission.phone_number}
                                onChange={e => setNewSubmission({ ...newSubmission, phone_number: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Email</label>
                            <input
                                required
                                type="email"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="..."
                                value={newSubmission.email}
                                onChange={e => setNewSubmission({ ...newSubmission, email: e.target.value })}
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
