'use client';

import {
    Plus, Search, Filter, Edit, Trash2, ExternalLink
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

// Mock Data
const INITIAL_CAMPAIGNS = [
    { id: 1, name: "Promo Lebaran 2024", channel: "Instagram", type: "Foto", date: "2024-04-05", time: "10:00", status: "Terjadwal", pic: "Siti Rahayu", color: "pink" },
    { id: 2, name: "Email Blast - Fitur Baru", channel: "Email", type: "Web", date: "2024-04-05", time: "14:00", status: "Terjadwal", pic: "Ahmad Yani", color: "blue" },
    { id: 3, name: "WhatsApp Follow Up Merchant", channel: "WhatsApp", type: "Foto", date: "2024-04-06", time: "09:00", status: "Draft", pic: "Siti Rahayu", color: "green" },
];

const CHANNEL_OPTIONS = ["Semua Channel", "WhatsApp", "Email", "TikTok", "Instagram", "Ads", "SEO"];
const CONTENT_TYPE_OPTIONS = ["Foto", "Video", "Web", "Artikel"];
const PIC_OPTIONS = ["Budi Santoso", "Siti Rahayu", "Ahmad Yani"];

export default function KampanyePage() {
    const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
    const [isIdModalOpen, setIsModalOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [selectedChannel, setSelectedChannel] = useState("Semua Channel");
    const [searchQuery, setSearchQuery] = useState("");

    const handleCreateCampaign = (newCampaign: any) => {
        const campaign = {
            id: campaigns.length + 1,
            ...newCampaign,
            status: "Terjadwal", // Default status for new campaigns
            color: getChannelColor(newCampaign.channel)
        };
        setCampaigns([campaign, ...campaigns]);
        setIsModalOpen(false);
        setToastMessage("Kampanye berhasil dibuat");
        setShowToast(true);
    };

    const getChannelColor = (channel: string) => {
        switch (channel.toLowerCase()) {
            case 'instagram': return 'pink';
            case 'email': return 'blue';
            case 'whatsapp': return 'green';
            case 'tiktok': return 'stone'; // black-ish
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
                    onClick={() => setIsModalOpen(true)}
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
                                        <td className="px-6 py-4 text-gray-600">{item.date} {item.time}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'Terjadwal' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{item.pic}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                                                    <ExternalLink size={16} />
                                                </button>
                                                <button className="p-1.5 text-green-600 hover:bg-green-50 rounded">
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-1.5 text-red-600 hover:bg-red-50 rounded">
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

            <CreateCampaignModal
                isOpen={isIdModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateCampaign}
            />

            <Toast
                message={toastMessage}
                isVisible={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
}

// Subcomponent: Create Campaign Modal
interface CreateCampaignModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
}

function CreateCampaignModal({ isOpen, onClose, onSubmit }: CreateCampaignModalProps) {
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
        <Modal isOpen={isOpen} onClose={onClose} title="Buat Kampanye Baru">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kampanye</label>
                    <input
                        name="name"
                        required
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Channel</label>
                        <select name="channel" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
                            {CHANNEL_OPTIONS.filter(c => c !== "Semua Channel").map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Konten</label>
                        <select name="type" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
                            {CONTENT_TYPE_OPTIONS.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link Konten</label>
                    <input
                        name="link"
                        type="url"
                        placeholder="https://..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                        <input
                            name="date"
                            type="date"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Waktu</label>
                        <input
                            name="time"
                            type="time"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PIC</label>
                    <select name="pic" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
                        {PIC_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
                    <textarea
                        name="notes"
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                    ></textarea>
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                    >
                        Simpan
                    </button>
                </div>
            </form>
        </Modal>
    );
}
