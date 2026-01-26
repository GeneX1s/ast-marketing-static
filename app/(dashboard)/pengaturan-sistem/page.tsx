'use client';

import {
    Shield, Lock, Smartphone, CheckCircle, Users, Activity,
    Plus, Edit2, X, AlertTriangle, RotateCcw, Save, Trash2,
    ChevronLeft, ChevronRight, Download, Search
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

// --- Types ---
interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    status: "Aktif" | "Nonaktif";
}

interface RolePermission {
    role: string;
    modules: { name: string; checked: boolean }[];
}

interface LogEntry {
    id: number;
    timestamp: string;
    user: string;
    role: string;
    module: string;
    action: string;
    object: string;
    ip: string;
    result: "Sukses" | "Gagal";
}

// --- Mock Data ---
const INITIAL_USERS: User[] = [
    { id: 1, name: "Budi Santoso", email: "budi.santoso@astpay.com", role: "Supervisor", status: "Aktif" },
    { id: 2, name: "Siti Rahayu", email: "siti.rahayu@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 3, name: "Ahmad Yani", email: "ahmad.yani@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 4, name: "Dewi Lestari", email: "dewi.lestari@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 5, name: "Eko Prasetyo", email: "eko.prasetyo@astpay.com", role: "Staff Sales", status: "Nonaktif" },
];

const MODULE_LIST = [
    "Dashboard", "Kampanye", "Laporan Sales", "Referral",
    "Form Pengajuan", "Pengaturan", "Manajemen User", "Activity Log"
];

const LOG_MODULE_OPTIONS = [
    "Semua Modul", "auth", "kampanye", "laporan sales", "referral", "form pengajuan", "pengaturan"
];

const INITIAL_LOGS: LogEntry[] = [
    { id: 1, timestamp: "2024-04-05 10:30:45", user: "Budi Santoso", role: "Supervisor", module: "kampanye", action: "Create", object: "Promo Lebaran 2024", ip: "192.168.1.10", result: "Sukses" },
    { id: 2, timestamp: "2024-04-05 10:15:22", user: "Siti Rahayu", role: "Staff Sales", module: "laporan sales", action: "Edit", object: "PT Maju Jaya - Status", ip: "192.168.1.15", result: "Sukses" },
    { id: 3, timestamp: "2024-04-05 09:45:12", user: "Budi Santoso", role: "Supervisor", module: "referral", action: "Create", object: "REF-MARKA-2024", ip: "192.168.1.10", result: "Sukses" },
    { id: 4, timestamp: "2024-04-05 09:30:00", user: "Ahmad Yani", role: "Staff Sales", module: "auth", action: "Login", object: "Login 2FA", ip: "192.168.1.20", result: "Sukses" },
    { id: 5, timestamp: "2024-04-05 08:15:30", user: "Budi Santoso", role: "Supervisor", module: "pengaturan", action: "Edit", object: "User: Eko Prasetyo - Status Inactive", ip: "192.168.1.10", result: "Sukses" },
    { id: 6, timestamp: "2024-04-05 08:00:15", user: "Dewi Lestari", role: "Staff Sales", module: "form pengajuan", action: "Create", object: "Merchant: UD Makmur Jaya", ip: "192.168.1.25", result: "Sukses" },
    { id: 7, timestamp: "2024-04-04 17:45:30", user: "Siti Rahayu", role: "Staff Sales", module: "kampanye", action: "Edit", object: "Promo Ramadan - Jadwal", ip: "192.168.1.15", result: "Sukses" },
    { id: 8, timestamp: "2024-04-04 17:30:22", user: "Ahmad Yani", role: "Staff Sales", module: "laporan sales", action: "Create", object: "Laporan Q1 2024", ip: "192.168.1.20", result: "Sukses" },
    { id: 9, timestamp: "2024-04-04 16:20:10", user: "Budi Santoso", role: "Supervisor", module: "referral", action: "Edit", object: "REF AGEN 001 - Status", ip: "192.168.1.10", result: "Sukses" },
    { id: 10, timestamp: "2024-04-04 15:55:00", user: "Dewi Lestari", role: "Staff Sales", module: "auth", action: "Logout", object: "Logout Normal", ip: "192.168.1.25", result: "Sukses" },
    // More mock data for pagination simulation
    ...Array.from({ length: 20 }, (_, i) => ({
        id: 11 + i,
        timestamp: "2024-04-04 14:00:00",
        user: "System Admin",
        role: "Admin",
        module: "pengaturan",
        action: "Update",
        object: `Constraint #${100 + i}`,
        ip: "127.0.0.1",
        result: "Sukses" as const
    }))
];

const DEFAULT_PERMISSIONS: RolePermission[] = [
    {
        role: "Supervisor",
        modules: MODULE_LIST.map(m => ({ name: m, checked: true }))
    },
    {
        role: "Staff Sales",
        modules: [
            { name: "Dashboard", checked: true },
            { name: "Kampanye", checked: false },
            { name: "Laporan Sales", checked: true },
            { name: "Form Pengajuan", checked: true },
            { name: "Referral", checked: false },
            { name: "Pengaturan", checked: false },
            { name: "Manajemen User", checked: false },
            { name: "Activity Log", checked: false },
        ]
    }
];

export default function PengaturanSistemPage() {
    const [activeTab, setActiveTab] = useState<"user" | "perizinan" | "keamanan" | "log">("user");
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // --- User State ---
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [userForm, setUserForm] = useState({ name: "", email: "", role: "Staff Sales" });

    // --- Perizinan State ---
    const [permissions, setPermissions] = useState<RolePermission[]>([]);
    const [initialPermissions, setInitialPermissions] = useState<RolePermission[]>([]);
    const [isSavePerizinanModalOpen, setIsSavePerizinanModalOpen] = useState(false);

    // --- Keamanan State ---
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [isOTPModalOpen, setIsOTPModalOpen] = useState(false);

    // --- Log State ---
    const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
    const [logSearch, setLogSearch] = useState("");
    const [logModuleFilter, setLogModuleFilter] = useState("Semua Modul");
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Initialize permissions on mount
    useEffect(() => {
        const copy = JSON.parse(JSON.stringify(DEFAULT_PERMISSIONS));
        setPermissions(copy);
        setInitialPermissions(JSON.parse(JSON.stringify(copy)));
    }, []);

    // --- User Actions ---
    const handleToggleStatus = (id: number) => {
        setUsers(prev => prev.map(u =>
            u.id === id ? { ...u, status: u.status === "Aktif" ? "Nonaktif" : "Aktif" } : u
        ));
        setToast({ isVisible: true, message: "Status user berhasil diubah" });
    };

    const handleSaveUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedUser) {
            setUsers(prev => prev.map(u => u.id === selectedUser.id ? { ...u, ...userForm } : u));
            setToast({ isVisible: true, message: "Perubahan user berhasil disimpan" });
        } else {
            const newUser: User = { id: Date.now(), ...userForm, status: "Aktif" };
            setUsers([newUser, ...users]);
            setToast({ isVisible: true, message: "User baru berhasil ditambahkan" });
        }
        closeUserModal();
    };

    const closeUserModal = () => {
        setIsUserModalOpen(false);
        setSelectedUser(null);
        setUserForm({ name: "", email: "", role: "Staff Sales" });
    };

    const handleDeleteUser = () => {
        if (!selectedUser) return;
        setUsers(prev => prev.filter(u => u.id !== selectedUser.id));
        setIsDeleteUserModalOpen(false);
        setToast({ isVisible: true, message: "User berhasil dihapus" });
    };

    // --- Perizinan Actions ---
    const handleTogglePermission = (roleIdx: number, moduleName: string) => {
        setPermissions(prev => {
            const newPerms = JSON.parse(JSON.stringify(prev));
            const module = newPerms[roleIdx].modules.find((m: any) => m.name === moduleName);
            if (module) module.checked = !module.checked;
            return newPerms;
        });
    };

    const handleResetPermissions = () => {
        setPermissions(JSON.parse(JSON.stringify(initialPermissions)));
        setToast({ isVisible: true, message: "Perizinan direset ke pengaturan terakhir" });
    };

    const handleSavePermissions = () => {
        setInitialPermissions(JSON.parse(JSON.stringify(permissions)));
        setIsSavePerizinanModalOpen(false);
        setToast({ isVisible: true, message: "Perizinan berhasil disimpan" });
    };

    // --- Keamanan Actions ---
    const handleToggle2FA = () => {
        if (is2FAEnabled) {
            setIs2FAEnabled(false);
            setToast({ isVisible: true, message: "2FA berhasil dinonaktifkan" });
        } else {
            setIsOTPModalOpen(true);
        }
    };

    const handleOTPSuccess = () => {
        setIsOTPModalOpen(false);
        setIs2FAEnabled(true);
        setToast({ isVisible: true, message: "2FA berhasil diaktifkan" });
    };

    // --- Log Actions ---
    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.user.toLowerCase().includes(logSearch.toLowerCase()) ||
            log.module.toLowerCase().includes(logSearch.toLowerCase()) ||
            log.object.toLowerCase().includes(logSearch.toLowerCase());
        const matchesModule = logModuleFilter === "Semua Modul" || log.module.toLowerCase() === logModuleFilter.toLowerCase();
        return matchesSearch && matchesModule;
    });

    const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
    const paginatedLogs = filteredLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handleExportLog = () => {
        setToast({ isVisible: true, message: "Export log dimulai..." });

        // Prepare CSV data as a simple way to simulate XLS
        const headers = ["Timestamp", "User", "Role", "Modul", "Aksi", "Objek", "IP", "Hasil"];
        const rows = filteredLogs.map(log => [
            log.timestamp, log.user, log.role, log.module, log.action, log.object, log.ip, log.result
        ]);

        const csvContent = [headers, ...rows].map(e => e.join("\t")).join("\n");
        const blob = new Blob([csvContent], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);

        const timestamp = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '');
        const filename = `Activity-${timestamp}.xls`;

        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />

            <div>
                <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
                <p className="text-gray-500 mt-1">Kelola user, perizinan, security, dan activity log</p>
            </div>

            {/* Tabs Navigation */}
            <div className="flex border-b border-gray-100 overflow-x-auto">
                {[
                    { id: "user", label: "Manajemen User", icon: Users },
                    { id: "perizinan", label: "Perizinan", icon: Shield },
                    { id: "keamanan", label: "Keamanan", icon: Lock },
                    { id: "log", label: "Log Aktivitas", icon: Activity }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                            "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                            activeTab === tab.id ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm min-h-[500px]">
                {activeTab === "user" && (
                    <div className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest text-gray-500">Kelola Akses User dan Role</h2>
                            </div>
                            <button
                                onClick={() => { setSelectedUser(null); setUserForm({ name: "", email: "", role: "Staff Sales" }); setIsUserModalOpen(true); }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                <Plus size={16} />
                                Tambah User
                            </button>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-gray-50">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-700 border-b border-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Nama</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Email</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px] text-center">Role</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px] text-center">Status</th>
                                        <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px] text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {users.map(user => (
                                        <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                                            <td className="px-6 py-4 text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${user.role === 'Supervisor' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Aktif' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => { setSelectedUser(user); setUserForm({ name: user.name, email: user.email, role: user.role }); setIsUserModalOpen(true); }}
                                                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleStatus(user.id)}
                                                        className="px-3 py-1 text-xs font-medium border border-gray-200 rounded-lg hover:bg-gray-50 whitespace-nowrap"
                                                    >
                                                        {user.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                                                    </button>
                                                    <button
                                                        onClick={() => { setSelectedUser(user); setIsDeleteUserModalOpen(true); }}
                                                        className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                                        title="Hapus"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === "perizinan" && (
                    <div className="p-6 space-y-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-1">Perizinan</h2>
                                <p className="text-sm text-gray-500">Kelola akses modul untuk setiap role</p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={handleResetPermissions}
                                    className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                                <button
                                    onClick={() => setIsSavePerizinanModalOpen(true)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm"
                                >
                                    Simpan Perubahan
                                </button>
                            </div>
                        </div>

                        <div className="space-y-10">
                            {permissions.map((rolePerm, roleIdx) => (
                                <div key={rolePerm.role} className="space-y-4">
                                    <div className="flex flex-col">
                                        <h3 className="text-base font-bold text-gray-900">{rolePerm.role}</h3>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Kelola akses modul untuk {rolePerm.role}</p>
                                    </div>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        {rolePerm.modules.map(module => (
                                            <div
                                                key={module.name}
                                                onClick={() => handleTogglePermission(roleIdx, module.name)}
                                                className={cn(
                                                    "flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer",
                                                    module.checked
                                                        ? "bg-green-50/50 border-green-200"
                                                        : "bg-gray-50/50 border-gray-100"
                                                )}
                                            >
                                                <div className={cn(
                                                    "w-5 h-5 rounded flex items-center justify-center transition-colors shadow-sm",
                                                    module.checked ? "bg-green-600 text-white" : "bg-white border-2 border-gray-200"
                                                )}>
                                                    {module.checked && <CheckCircle size={14} />}
                                                </div>
                                                <span className={cn(
                                                    "text-sm font-medium",
                                                    module.checked ? "text-gray-900" : "text-gray-400"
                                                )}>
                                                    {module.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === "keamanan" && (
                    <div className="p-10 space-y-6">
                        <div>
                            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-1">Pengaturan Keamanan</h2>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-8 flex items-center justify-between group hover:border-blue-100 transition-colors">
                            <div className="space-y-1">
                                <h3 className="text-base font-bold text-gray-900">Autentikasi 2 Faktor (2FA)</h3>
                                <p className="text-sm text-gray-500 font-medium">
                                    {is2FAEnabled ? "Aktif - Memerlukan verifikasi OTP login" : "Nonaktif - Login tanpa verifikasi OTP"}
                                </p>
                            </div>
                            <button
                                onClick={handleToggle2FA}
                                className={cn(
                                    "w-14 h-7 rounded-full transition-all relative flex items-center px-1",
                                    is2FAEnabled ? "bg-blue-600" : "bg-gray-300"
                                )}
                            >
                                <div className={cn(
                                    "w-5 h-5 bg-white rounded-full transition-all shadow-sm",
                                    is2FAEnabled ? "translate-x-7" : "translate-x-0"
                                )} />
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "log" && (
                    <div className="p-6 flex flex-col h-[650px]">
                        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
                            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest hidden md:block">Log Aktivitas Sistem</h2>

                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <div className="relative flex-1 md:w-64">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                    <input
                                        type="text"
                                        placeholder="Cari user, modul, atau objek..."
                                        value={logSearch}
                                        onChange={(e) => { setLogSearch(e.target.value); setCurrentPage(1); }}
                                        className="w-full pl-9 pr-4 py-2 border border-gray-100 rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <select
                                    value={logModuleFilter}
                                    onChange={(e) => { setLogModuleFilter(e.target.value); setCurrentPage(1); }}
                                    className="px-4 py-2 border border-gray-100 rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {LOG_MODULE_OPTIONS.map(opt => <option key={opt}>{opt}</option>)}
                                </select>
                                <button
                                    onClick={handleExportLog}
                                    className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-white hover:border-blue-200 transition-all bg-gray-50 shrink-0"
                                >
                                    <Download size={16} />
                                    Export
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-x-auto border border-gray-50 rounded-xl overflow-y-auto custom-scrollbar">
                            <table className="w-full text-xs text-left">
                                <thead className="bg-gray-50 text-gray-600 border-b border-gray-50 sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest">Timestamp</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest">User</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest text-center">Role</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest text-center">Modul</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest text-center">Aksi</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest">Objek</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest">IP</th>
                                        <th className="px-6 py-4 font-bold uppercase tracking-widest text-center">Hasil</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {paginatedLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-blue-50/30 transition-colors">
                                            <td className="px-6 py-4 font-mono text-gray-400">{log.timestamp}</td>
                                            <td className="px-6 py-4 font-bold text-gray-800">{log.user}</td>
                                            <td className="px-6 py-4 text-center text-gray-500">{log.role}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md font-medium">{log.module}</span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={cn(
                                                    "px-2 py-0.5 rounded-md font-bold",
                                                    log.action === 'Create' ? "bg-green-50 text-green-600" :
                                                        log.action === 'Edit' || log.action === 'Update' ? "bg-yellow-50 text-yellow-600" :
                                                            "bg-blue-50 text-blue-600"
                                                )}>{log.action}</span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600 font-medium">{log.object}</td>
                                            <td className="px-6 py-4 text-gray-400 font-mono">{log.ip}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-full font-bold uppercase tracking-wider text-[9px]">
                                                    {log.result}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col md:flex-row items-center justify-between mt-6 pt-4 border-t border-gray-50 gap-4">
                            <p className="text-sm text-gray-500 font-medium">
                                Menampilkan {(currentPage - 1) * itemsPerPage + 1}&ndash;{Math.min(currentPage * itemsPerPage, filteredLogs.length)} dari {filteredLogs.length}
                            </p>

                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">Rows per page:</span>
                                    <select
                                        value={itemsPerPage}
                                        onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                                        className="text-sm font-bold bg-transparent outline-none cursor-pointer"
                                    >
                                        <option value={10}>10</option>
                                        <option value={25}>25</option>
                                        <option value={50}>50</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-1">
                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(prev => prev - 1)}
                                        className="p-1.5 border border-gray-100 rounded-lg hover:bg-gray-50 disabled:opacity-30 transition-all shadow-sm"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={cn(
                                                "w-8 h-8 rounded-lg text-sm font-bold transition-all shadow-sm",
                                                currentPage === page ? "bg-blue-600 text-white" : "border border-gray-100 hover:bg-gray-50"
                                            )}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                    <button
                                        disabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(prev => prev + 1)}
                                        className="p-1.5 border border-gray-100 rounded-lg hover:bg-gray-50 disabled:opacity-30 transition-all shadow-sm"
                                    >
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modals */}
            <Modal isOpen={isUserModalOpen} onClose={closeUserModal} title={selectedUser ? "Edit User" : "Tambah User Baru"}>
                <form onSubmit={handleSaveUser} className="space-y-4 pt-2">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nama Lengkap</label>
                        <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500" value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email</label>
                        <input required type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Role</label>
                        <select className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white" value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value })}>
                            <option>Supervisor</option>
                            <option>Staff Sales</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-6">
                        <button type="button" onClick={closeUserModal} className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50">Batal</button>
                        <button type="submit" className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-sm">Simpan</button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={isDeleteUserModalOpen} onClose={() => setIsDeleteUserModalOpen(false)} title="Hapus User">
                <div className="space-y-6 pt-2">
                    <div className="flex items-center gap-4 text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                        <AlertTriangle size={32} />
                        <p className="text-sm font-medium leading-relaxed">Apakah Anda yakin ingin menghapus user ini? Tindakan ini tidak dapat dibatalkan.</p>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button onClick={() => setIsDeleteUserModalOpen(false)} className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50">Batal</button>
                        <button onClick={handleDeleteUser} className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 shadow-sm">Hapus</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isSavePerizinanModalOpen} onClose={() => setIsSavePerizinanModalOpen(false)} title="Simpan Perubahan Perizinan">
                <div className="space-y-6 pt-2">
                    <p className="text-sm text-gray-500 leading-relaxed text-center">Apakah Anda yakin ingin menyimpan perubahan perizinan?<br />Perubahan akan berlaku segera.</p>
                    <div className="flex gap-3 pt-2">
                        <button onClick={() => setIsSavePerizinanModalOpen(false)} className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50">Batal</button>
                        <button onClick={handleSavePermissions} className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-sm">Simpan</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isOTPModalOpen} onClose={() => setIsOTPModalOpen(false)} title=" ">
                <OTPVerificationStep onSuccess={handleOTPSuccess} />
            </Modal>
        </div>
    );
}

// --- Subcomponents ---

function OTPVerificationStep({ onSuccess }: { onSuccess: () => void }) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => { inputRefs.current[0]?.focus(); }, []);

    const handleChange = (index: number, value: string) => {
        if (isNaN(Number(value))) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value !== "" && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) inputRefs.current[index - 1]?.focus();
    };

    const handleVerify = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setTimeout(() => { onSuccess(); }, 1500);
        }, 1200);
    };

    const isComplete = otp.every(digit => digit !== "");

    return (
        <div className="text-center space-y-6 pb-4">
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4 shadow-inner">
                    <Shield size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Verifikasi 2FA</h2>
                <p className="text-sm text-gray-500 mt-2">Kode OTP telah dikirim ke email/WhatsApp Anda</p>
            </div>

            <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={el => { if (el) inputRefs.current[index] = el }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        disabled={isLoading || isSuccess}
                        className="w-10 h-12 lg:w-12 lg:h-14 border border-gray-300 rounded-xl text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all shadow-sm"
                    />
                ))}
            </div>

            <button
                onClick={handleVerify}
                disabled={!isComplete || isLoading || isSuccess}
                className={cn(
                    "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-sm",
                    isComplete && !isLoading && !isSuccess ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-300 text-white cursor-not-allowed",
                    isSuccess && "bg-green-600"
                )}
            >
                {isLoading ? "Menunggu verifikasi..." : isSuccess ? <CheckCircle size={20} /> : "Verifikasi"}
            </button>
        </div>
    );
}
