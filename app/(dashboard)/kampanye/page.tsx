'use client';

import {
    Plus, Search, Edit, Trash2, ExternalLink, AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";

// Mock Data
const INITIAL_CAMPAIGNS = [
    { id: 1, name: "Promo Lebaran 2024", channel: "Instagram", type: "Foto", link: "https://drive.google.com/file/d/abc123", date: "2024-04-05", time: "10:00", status: "Terjadwal", pic: "Siti Rahayu", color: "pink", notes: "Posting di stories dan feed" },
    { id: 2, name: "Email Blast - Fitur Baru", channel: "Email", type: "Web", link: "https://mail.google.com", date: "2024-04-05", time: "14:00", status: "Terjadwal", pic: "Ahmad Yani", color: "blue", notes: "" },
    { id: 3, name: "WhatsApp Follow Up Merchant", channel: "WhatsApp", type: "Foto", link: "https://wa.me/123", date: "2024-04-06", time: "09:00", status: "Draft", pic: "Siti Rahayu", color: "green", notes: "" },
];

const CHANNEL_OPTIONS = ["Semua Channel", "WhatsApp", "Email", "TikTok", "Instagram", "Ads", "SEO"];
const CONTENT_TYPE_OPTIONS = ["Foto", "Video", "Web", "Artikel"];
const PIC_OPTIONS = ["Budi Santoso", "Siti Rahayu", "Ahmad Yani"];

export default function KampanyePage() {
    const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [selectedChannel, setSelectedChannel] = useState("Semua Channel");
    const [searchQuery, setSearchQuery] = useState("");

    const handleCreateCampaign = (newCampaign: any) => {
        const campaign = {
            id: campaigns.length + 1,
            ...newCampaign,
            status: "Terjadwal",
            color: getChannelColor(newCampaign.channel)
        };
        setCampaigns([campaign, ...campaigns]);
        setIsCreateModalOpen(false);
        setToastMessage("Kampanye berhasil dibuat");
        setShowToast(true);
    };

    const handleEditCampaign = (updatedCampaign: any) => {
        setCampaigns(campaigns.map(c =>
            c.id === selectedCampaign.id
                ? { ...c, ...updatedCampaign, color: getChannelColor(updatedCampaign.channel) }
                : c
        ));
        setIsEditModalOpen(false);
        setToastMessage("Kampanye berhasil diperbarui");
        setShowToast(true);
    };

    const handleDeleteCampaign = () => {
        setCampaigns(campaigns.filter(c => c.id !== selectedCampaign.id));
        setIsDeleteModalOpen(false);
        setToastMessage("Kampanye berhasil dihapus");
        setShowToast(true);
    };

    const getChannelColor = (channel: string) => {
        switch (channel.toLowerCase()) {
            case 'instagram': return 'pink';
            case 'email': return 'blue';
            case 'whatsapp': return 'green';
            case 'tiktok': return 'stone';
            case 'ads': return 'purple';
            case 'seo': return 'orange';
            default: return 'gray';
        }
    };

    const filteredCampaigns = campaigns.filter(campaign => {
        const matchesChannel = selectedChannel === "Semua Channel" || campaign.channel === selectedChannel;
        const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesChannel && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Kampanye Marketing</h1>
                    <p className="text-gray-500 mt-1">Kelola konten marketing di berbagai channel</p>
                </div>
                <button
                    onClick={() => { setSelectedCampaign(null); setIsCreateModalOpen(true); }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                    <Plus size={16} />
                    Buat Kampanye
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Cari kampanye..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="relative w-full md:w-48">
                    <select
                        value={selectedChannel}
                        onChange={(e) => setSelectedChannel(e.target.value)}
                        className="w-full appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                        {CHANNEL_OPTIONS.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nama Kampanye</th>
                                <th className="px-6 py-4 font-semibold">Channel</th>
                                <th className="px-6 py-4 font-semibold">Tipe Konten</th>
                                <th className="px-6 py-4 font-semibold">Jadwal</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">PIC</th>
                                <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredCampaigns.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                                        Tidak ada kampanye ditemukan.
                                    </td>
                                </tr>
                            ) : (
                                filteredCampaigns.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-${item.color}-50 text-${item.color}-700 border border-${item.color}-100`}>
                                                {item.channel}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{item.type}</td>
                                        <td className="px-6 py-4 text-gray-600 font-mono text-xs">{item.date} {item.time}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'Terjadwal' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{item.pic}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                    title="Buka Link Konten"
                                                >
                                                    <ExternalLink size={16} />
                                                </a>
                                                <button
                                                    onClick={() => { setSelectedCampaign(item); setIsEditModalOpen(true); }}
                                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                                                    title="Edit Kampanye"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => { setSelectedCampaign(item); setIsDeleteModalOpen(true); }}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                                                    title="Hapus Kampanye"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <CampaignModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleCreateCampaign}
                title="Buat Kampanye Baru"
            />

            <CampaignModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleEditCampaign}
                title="Edit Kampanye"
                initialData={selectedCampaign}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteCampaign}
                itemTitle={selectedCampaign?.name}
            />

            <Toast
                message={toastMessage}
                isVisible={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}

// Subcomponent: Campaign Modal (Unified for Create/Edit)
interface CampaignModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    title: string;
    initialData?: any;
}

function CampaignModal({ isOpen, onClose, onSubmit, title, initialData }: CampaignModalProps) {
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            channel: formData.get('channel'),
            type: formData.get('type'),
            link: formData.get('link'),
            date: formData.get('date'),
            time: formData.get('time'),
            pic: formData.get('pic'),
            notes: formData.get('notes'),
        };
        onSubmit(data);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nama Kampanye</label>
                    <input
                        name="name"
                        required
                        type="text"
                        defaultValue={initialData?.name || ""}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Masukkan nama kampanye"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Channel</label>
                        <select
                            name="channel"
                            defaultValue={initialData?.channel || "Instagram"}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                        >
                            {CHANNEL_OPTIONS.filter(c => c !== "Semua Channel").map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tipe Konten</label>
                        <select
                            name="type"
                            defaultValue={initialData?.type || "Foto"}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                        >
                            {CONTENT_TYPE_OPTIONS.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Link Konten</label>
                    <input
                        name="link"
                        type="url"
                        required
                        defaultValue={initialData?.link || ""}
                        placeholder="https://drive.google.com/..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tanggal</label>
                        <input
                            name="date"
                            type="date"
                            required
                            defaultValue={initialData?.date || ""}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Waktu</label>
                        <input
                            name="time"
                            type="time"
                            required
                            defaultValue={initialData?.time || ""}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">PIC</label>
                    <select
                        name="pic"
                        defaultValue={initialData?.pic || "Siti Rahayu"}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                    >
                        {PIC_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Catatan</label>
                    <textarea
                        name="notes"
                        rows={3}
                        defaultValue={initialData?.notes || ""}
                        placeholder="Tambahkan catatan jika ada..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    ></textarea>
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        {initialData ? "Perbarui" : "Simpan"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

// Subcomponent: Delete Confirmation Modal
interface DeleteConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    itemTitle?: string;
}

function DeleteConfirmationModal({ isOpen, onClose, onConfirm, itemTitle }: DeleteConfirmationModalProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Hapus Kampanye">
            <div className="space-y-4">
                <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-lg border border-red-100">
                    <AlertTriangle size={24} className="shrink-0" />
                    <p className="text-sm font-medium">Apakah Anda yakin ingin menghapus kampanye ini? Tindakan ini tidak dapat dibatalkan.</p>
                </div>
                {itemTitle && (
                    <p className="text-sm text-gray-600">
                        Menghapus kampanye: <span className="font-bold text-gray-900">{itemTitle}</span>
                    </p>
                )}
                <div className="flex gap-3 pt-2">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        Batal
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm"
                    >
                        Hapus
                    </button>
                </div>
            </div>
        </Modal>
    );
}
