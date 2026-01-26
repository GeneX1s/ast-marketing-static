'use client';

import {
    Plus, Search, Copy, Edit, Trash2, ToggleRight, ToggleLeft, AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";

interface Referral {
    id: number;
    recruiter: string;
    code: string;
    scheme: string;
    total: number;
    active: number;
    commission: string;
    status: boolean;
    commissionType: "Nominal Tetap per Signup" | "Persentase dari Transaksi";
    commissionValue: number;
}

const INITIAL_REFERRALS: Referral[] = [
    {
        id: 1,
        recruiter: "Tim Marketing A",
        code: "REF-MARKA-2024",
        scheme: "Rp 50.000 per signup",
        total: 156,
        active: 142,
        commission: "Rp 7.800.000",
        status: false,
        commissionType: "Nominal Tetap per Signup",
        commissionValue: 50000
    },
    {
        id: 2,
        recruiter: "Budi Santoso",
        code: "REF-BUDI-2024",
        scheme: "5% dari transaksi",
        total: 89,
        active: 78,
        commission: "Rp 4.450.000",
        status: true,
        commissionType: "Persentase dari Transaksi",
        commissionValue: 5
    },
    {
        id: 3,
        recruiter: "Siti Rahayu",
        code: "REF-SITI-2024",
        scheme: "Rp 75.000 per signup",
        total: 45,
        active: 40,
        commission: "Rp 3.375.000",
        status: true,
        commissionType: "Nominal Tetap per Signup",
        commissionValue: 75000
    },
    {
        id: 4,
        recruiter: "Partnership XYZ",
        code: "REF-XYZ-2024",
        scheme: "10% dari transaksi",
        total: 12,
        active: 10,
        commission: "Rp 1.200.000",
        status: false,
        commissionType: "Persentase dari Transaksi",
        commissionValue: 10
    },
];

export default function ReferralPage() {
    const [referrals, setReferrals] = useState<Referral[]>(INITIAL_REFERRALS);
    const [searchQuery, setSearchQuery] = useState("");
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // Modals state
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [selectedReferral, setSelectedReferral] = useState<Referral | null>(null);

    // Form states
    const [formData, setFormData] = useState({
        recruiter: "",
        code: "",
        commissionType: "Nominal Tetap per Signup" as Referral["commissionType"],
        commissionValue: 0,
    });

    const handleToggleStatus = (id: number) => {
        setReferrals(prev => prev.map(r =>
            r.id === id ? { ...r, status: !r.status } : r
        ));
        setToast({ isVisible: true, message: "Status referral berhasil diubah" });
    };

    const handleOpenEdit = (referral: Referral) => {
        setSelectedReferral(referral);
        setFormData({
            recruiter: referral.recruiter,
            code: referral.code,
            commissionType: referral.commissionType,
            commissionValue: referral.commissionValue,
        });
        setIsEditModalOpen(true);
    };

    const handleOpenDelete = (referral: Referral) => {
        setSelectedReferral(referral);
        setIsDeleteModalOpen(true);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const schemeText = formData.commissionType === "Nominal Tetap per Signup"
            ? `Rp ${formData.commissionValue.toLocaleString()} per signup`
            : `${formData.commissionValue}% dari transaksi`;

        if (isEditModalOpen && selectedReferral) {
            setReferrals(prev => prev.map(r =>
                r.id === selectedReferral.id
                    ? { ...r, ...formData, scheme: schemeText }
                    : r
            ));
            setIsEditModalOpen(false);
            setToast({ isVisible: true, message: "Kode Referral berhasil dibuat" });
        } else {
            const newRef: Referral = {
                id: Date.now(),
                ...formData,
                scheme: schemeText,
                total: 0,
                active: 0,
                commission: "Rp 0",
                status: true,
            };
            setReferrals([newRef, ...referrals]);
            setIsCreateModalOpen(false);
            setToast({ isVisible: true, message: "Kode Referral berhasil dibuat" });
        }
        resetForm();
    };

    const handleDelete = () => {
        if (selectedReferral) {
            setReferrals(prev => prev.filter(r => r.id !== selectedReferral.id));
            setIsDeleteModalOpen(false);
            setToast({ isVisible: true, message: "Kode Referral berhasil dihapus" });
        }
    };

    const resetForm = () => {
        setFormData({
            recruiter: "",
            code: "",
            commissionType: "Nominal Tetap per Signup",
            commissionValue: 0,
        });
        setSelectedReferral(null);
    };

    const filteredReferrals = referrals.filter(r =>
        r.recruiter.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Referral</h1>
                    <p className="text-gray-500 mt-1">Kelola kode referral dan komisi</p>
                </div>
                <button
                    onClick={() => { resetForm(); setIsCreateModalOpen(true); }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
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
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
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
                            {filteredReferrals.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.recruiter}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="bg-gray-100 px-2 py-1 rounded font-mono text-xs text-gray-600">{item.code}</span>
                                            <button
                                                className="text-gray-400 hover:text-blue-600 transition-colors"
                                                title="Salin Kode"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(item.code);
                                                    setToast({ isVisible: true, message: "Kode berhasil disalin" });
                                                }}
                                            >
                                                <Copy size={14} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{item.scheme}</td>
                                    <td className="px-6 py-4 text-center">{item.total}</td>
                                    <td className="px-6 py-4 text-center text-green-600 font-medium">{item.active}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.commission}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleToggleStatus(item.id)}
                                            className={`transition-colors flex justify-center mx-auto ${item.status ? "text-green-500" : "text-gray-300"}`}
                                        >
                                            {item.status ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => handleOpenEdit(item)}
                                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleOpenDelete(item)}
                                                className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                                            >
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

            {/* Create/Edit Modal */}
            <Modal
                isOpen={isCreateModalOpen || isEditModalOpen}
                onClose={() => { setIsCreateModalOpen(false); setIsEditModalOpen(false); }}
                title={isEditModalOpen ? "Edit Kode Referral" : "Buat Kode Referral Baru"}
            >
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama Recruiter/Tim</label>
                        <input
                            required
                            type="text"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Nama recruiter atau tim"
                            value={formData.recruiter}
                            onChange={e => setFormData({ ...formData, recruiter: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Kode Referral</label>
                        <input
                            required
                            type="text"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none uppercase font-mono"
                            placeholder="REF-XXXX-2024"
                            value={formData.code}
                            onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tipe Komisi</label>
                        <select
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                            value={formData.commissionType}
                            onChange={e => setFormData({ ...formData, commissionType: e.target.value as any })}
                        >
                            <option>Nominal Tetap per Signup</option>
                            <option>Persentase dari Transaksi</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Nominal Komisi {formData.commissionType === "Nominal Tetap per Signup" ? "(Rp)" : "(%)"}
                        </label>
                        <input
                            required
                            type="number"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder={formData.commissionType === "Nominal Tetap per Signup" ? "50000" : "5"}
                            value={formData.commissionValue || ""}
                            onChange={e => setFormData({ ...formData, commissionValue: Number(e.target.value) })}
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => { setIsCreateModalOpen(false); setIsEditModalOpen(false); }}
                            className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                            {isEditModalOpen ? "Perbarui" : "Buat"}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Konfirmasi Hapus"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                        <AlertTriangle size={24} />
                        <p className="text-sm font-medium">Apakah Anda yakin ingin menghapus kode referral ini?</p>
                    </div>
                    <p className="text-sm text-gray-500">
                        Menghapus <span className="font-semibold text-gray-800">{selectedReferral?.code}</span> akan menghentikan pelacakan referral untuk link terkait.
                    </p>
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleDelete}
                            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                        >
                            Hapus
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
