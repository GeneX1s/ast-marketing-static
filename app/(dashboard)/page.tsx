import {
    Target, Users, FileClock, Gift,
    Plus, Instagram, Mail, MessageCircle, Video, FileText,
    Clock, AlertCircle
} from "lucide-react";
import Link from "next/link";
import { StatCard, QuickAction } from "@/components/DashboardWidgets";

export default function Home() {
    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Selamat datang kembali, berikut ringkasan hari ini</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Kampanye Aktif"
                    value="12"
                    subtext="3 terjadwal hari ini"
                    icon={Target}
                    iconClassName="bg-blue-100 text-blue-600"
                />
                <StatCard
                    title="Prospek Baru"
                    value="47"
                    subtext="Minggu ini"
                    icon={Users}
                    iconClassName="bg-green-100 text-green-600"
                />
                <StatCard
                    title="Pengajuan Pending"
                    value="23"
                    subtext="8 perlu verifikasi"
                    icon={FileClock}
                    iconClassName="bg-orange-100 text-orange-600"
                />
                <StatCard
                    title="Total Sign-up Referral"
                    value="156"
                    subtext="Bulan ini"
                    icon={Gift}
                    iconClassName="bg-purple-100 text-purple-600"
                />
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">Aksi Cepat</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <QuickAction
                        label="Tambah Kampanye"
                        icon={Plus}
                        colorClass="text-blue-600 border-blue-200 hover:bg-blue-50"
                        href="/kampanye"
                    />
                    <QuickAction
                        label="Tambah Prospek"
                        icon={Plus}
                        colorClass="text-green-600 border-green-200 hover:bg-green-50"
                        href="/laporan-sales"
                    />
                    <QuickAction
                        label="Buat Kode Referral"
                        icon={Plus}
                        colorClass="text-purple-600 border-purple-200 hover:bg-purple-50"
                        href="/referral"
                    />
                    <QuickAction
                        label="Buat Pengajuan"
                        icon={Plus}
                        colorClass="text-orange-600 border-orange-200 hover:bg-orange-50"
                        href="/form-pengajuan"
                    />
                </div>
            </div>

            {/* Bottom Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Posting Terjadwal */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Clock size={20} className="text-gray-400" />
                            <h2 className="font-semibold text-gray-900">Posting Terjadwal Hari Ini</h2>
                        </div>
                        <Link href="/kampanye" className="text-sm text-blue-600 hover:underline">Lihat Semua</Link>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {[
                            { title: "Posting Instagram - Promo Lebaran", time: "10:00", platform: "Instagram", badgeColor: "bg-blue-100 text-blue-700" },
                            { title: "Email Blast - Fitur Baru AST PAY", time: "14:00", platform: "Email", badgeColor: "bg-indigo-100 text-indigo-700" },
                            { title: "WhatsApp Campaign - Follow Up Merchant", time: "16:00", platform: "WhatsApp", badgeColor: "bg-green-100 text-green-700" },
                            { title: "TikTok Video - Tutorial Pembayaran", time: "19:00", platform: "TikTok", badgeColor: "bg-gray-100 text-gray-800" },
                            { title: "SEO Article - Keuntungan Merchant", time: "Pending", platform: "Blog", badgeColor: "bg-orange-100 text-orange-800" },
                        ].map((item, i) => (
                            <div key={i} className="p-4 hover:bg-gray-50 flex justify-between items-center group">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600">{item.title}</h3>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                            <Clock size={12} /> {item.time}
                                        </span>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${item.badgeColor}`}>
                                            {item.platform}
                                        </span>
                                    </div>
                                </div>
                                <span className="text-xs font-medium px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                                    Pending
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Follow-up Prioritas */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <AlertCircle size={20} className="text-orange-500" />
                            <h2 className="font-semibold text-gray-900">Follow-up Prioritas</h2>
                        </div>
                        <Link href="/laporan-sales" className="text-sm text-blue-600 hover:underline">Lihat Semua</Link>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {[
                            { name: "PT Maju Jaya", pic: "Siti Rahayu", status: "Negosiasi", due: "Hari ini", priority: "Tinggi", statusColor: "bg-blue-100 text-blue-700", priorityColor: "bg-red-50 text-red-600" },
                            { name: "Toko Berkah Abadi", pic: "Ahmad Yani", status: "Demo", due: "Hari ini", priority: "Tinggi", statusColor: "bg-purple-100 text-purple-700", priorityColor: "bg-red-50 text-red-600" },
                            { name: "UD Sejahtera", pic: "Budi Santoso", status: "Dihubungi", due: "Besok", priority: "Sedang", statusColor: "bg-sky-100 text-sky-700", priorityColor: "bg-yellow-50 text-yellow-600" },
                            { name: "CV Karya Mandiri", pic: "Rina Wati", status: "Baru", due: "Besok", priority: "Sedang", statusColor: "bg-gray-100 text-gray-700", priorityColor: "bg-yellow-50 text-yellow-600" },
                        ].map((item, i) => (
                            <div key={i} className="p-4 hover:bg-gray-50 flex justify-between items-center">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                                    <p className="text-xs text-gray-500 mt-0.5">PIC: {item.pic}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className={`text-[10px] px-2 py-0.5 rounded text-xs font-medium ${item.statusColor}`}>
                                            {item.status}
                                        </span>
                                        <span className="text-xs text-gray-400">Jatuh tempo: {item.due}</span>
                                    </div>
                                </div>
                                <span className={`text-xs font-medium px-2 py-1 rounded ${item.priorityColor}`}>
                                    {item.priority}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
