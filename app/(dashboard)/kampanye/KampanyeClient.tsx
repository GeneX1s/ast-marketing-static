'use client';

import {
    Plus, Search, Edit, Trash2, ExternalLink, AlertTriangle
} from "lucide-react";
import { useState, useTransition } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { createKampanye, updateKampanye, deleteKampanye } from "@/lib/actions";

interface User {
    id: number;
    name: string | null;
}

interface Campaign {
    id: number;
    name: string | null;
    channel: string | null;
    type: string | null;
    schedule: Date;
    status: string | null;
    content_url: string | null;
    notes: string | null;
    pic_id: number | null;
}

interface KampanyeClientProps {
    initialCampaigns: Campaign[];
    users: User[];
}

const CHANNEL_OPTIONS = ["Semua Channel", "WhatsApp", "Email", "TikTok", "Instagram", "Ads", "SEO"];
const CONTENT_TYPE_OPTIONS = ["Foto", "Video", "Web", "Artikel"];

export default function KampanyeClient({ initialCampaigns, users }: KampanyeClientProps) {
    const [isPending, startTransition] = useTransition();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
    const [toast, setToast] = useState({ isVisible: false, message: "" });
    const [selectedChannel, setSelectedChannel] = useState("Semua Channel");
    const [searchQuery, setSearchQuery] = useState("");

    const handleCreateCampaign = async (data: any) => {
        const schedule = new Date(`${data.date}T${data.time}`);
        startTransition(async () => {
            const result = await createKampanye({
                name: data.name,
                channel: data.channel,
                type: data.type,
                pic_id: parseInt(data.pic_id),
                schedule: schedule,
                content_url: data.content_url,
                notes: data.notes
            });

            if (result.success) {
                setIsCreateModalOpen(false);
                setToast({ isVisible: true, message: "Kampanye berhasil dibuat" });
            } else {
                setToast({ isVisible: true, message: result.error || "Gagal membuat kampanye" });
            }
        });
    };

    const handleEditCampaign = async (data: any) => {
        if (!selectedCampaign) return;
        const schedule = new Date(`${data.date}T${data.time}`);
        startTransition(async () => {
            const result = await updateKampanye(selectedCampaign.id, {
                name: data.name,
                channel: data.channel,
                type: data.type,
                pic_id: parseInt(data.pic_id),
                schedule: schedule,
                content_url: data.content_url,
                notes: data.notes
            });

            if (result.success) {
                setIsEditModalOpen(false);
                setToast({ isVisible: true, message: "Kampanye berhasil diperbarui" });
            } else {
                setToast({ isVisible: true, message: result.error || "Gagal memperbarui kampanye" });
            }
        });
    };

    const handleDeleteCampaign = async () => {
        if (!selectedCampaign) return;
        startTransition(async () => {
            const result = await deleteKampanye(selectedCampaign.id);

            if (result.success) {
                setIsDeleteModalOpen(false);
                setToast({ isVisible: true, message: "Kampanye berhasil dihapus" });
            } else {
                setToast({ isVisible: true, message: result.error || "Gagal menghapus kampanye" });
            }
        });
    };

    const getChannelColor = (channel: string | null) => {
        if (!channel) return 'gray';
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

    const filteredCampaigns = initialCampaigns.filter(campaign => {
        const matchesChannel = selectedChannel === "Semua Channel" || campaign.channel === selectedChannel;
        const matchesSearch = (campaign.name || "").toLowerCase().includes(searchQuery.toLowerCase());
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
                                filteredCampaigns.map((item) => {
                                    const color = getChannelColor(item.channel);
                                    const dateStr = item.schedule.toLocaleDateString('id-ID');
                                    const timeStr = item.schedule.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                                    const pic = users.find(u => u.id === item.pic_id)?.name || "-";

                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-${color}-50 text-${color}-700 border border-${color}-100`}>
                                                    {item.channel}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{item.type}</td>
                                            <td className="px-6 py-4 text-gray-600 font-mono text-xs">{dateStr} {timeStr}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'Terjadwal' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{pic}</td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {item.content_url && (
                                                        <a
                                                            href={item.content_url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                            title="Buka Link Konten"
                                                        >
                                                            <ExternalLink size={16} />
                                                        </a>
                                                    )}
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
                                    );
                                })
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
                users={users}
                isPending={isPending}
            />

            <CampaignModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleEditCampaign}
                title="Edit Kampanye"
                initialData={selectedCampaign}
                users={users}
                isPending={isPending}
            />

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDeleteCampaign}
                itemTitle={selectedCampaign?.name || ""}
                isPending={isPending}
            />

            <Toast
                message={toast.message}
                isVisible={toast.isVisible}
                onClose={() => setToast({ ...toast, isVisible: false })}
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
    initialData?: Campaign | null;
    users: User[];
    isPending: boolean;
}

function CampaignModal({ isOpen, onClose, onSubmit, title, initialData, users, isPending }: CampaignModalProps) {
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            channel: formData.get('channel'),
            type: formData.get('type'),
            content_url: formData.get('content_url'),
            date: formData.get('date'),
            time: formData.get('time'),
            pic_id: formData.get('pic_id'),
            notes: formData.get('notes'),
        };
        onSubmit(data);
    };

    const defaultDate = initialData?.schedule ? new Date(initialData.schedule).toISOString().split('T')[0] : "";
    const defaultTime = initialData?.schedule ? new Date(initialData.schedule).toTimeString().split(' ')[0].substring(0, 5) : "";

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
                        name="content_url"
                        type="url"
                        required
                        defaultValue={initialData?.content_url || ""}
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
                            defaultValue={defaultDate}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Waktu</label>
                        <input
                            name="time"
                            type="time"
                            required
                            defaultValue={defaultTime}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">PIC</label>
                    <select
                        name="pic_id"
                        defaultValue={initialData?.pic_id || ""}
                        required
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                    >
                        <option value="" disabled>Pilih PIC</option>
                        {users.map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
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
                        disabled={isPending}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
                    >
                        {isPending ? "Proses..." : (initialData ? "Perbarui" : "Simpan")}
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
    itemTitle: string;
    isPending: boolean;
}

function DeleteConfirmationModal({ isOpen, onClose, onConfirm, itemTitle, isPending }: DeleteConfirmationModalProps) {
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
                        disabled={isPending}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50"
                    >
                        {isPending ? "Menghapus..." : "Hapus"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
