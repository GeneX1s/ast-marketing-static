'use client';

import {
    Shield, Lock, Smartphone, CheckCircle, Users, Activity,
    Settings2, Plus, Edit2, Trash2, X, AlertTriangle, RotateCcw, Save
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

// --- Mock Data ---
const INITIAL_USERS: User[] = [
    { id: 1, name: "Budi Santoso", email: "budi.santoso@astpay.com", role: "Supervisor", status: "Aktif" },
    { id: 2, name: "Siti Rahayu", email: "siti.rahayu@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 3, name: "Ahmad Yani", email: "ahmad.yali@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 4, name: "Dewi Lestari", email: "dewi.lestari@astpay.com", role: "Staff Sales", status: "Aktif" },
    { id: 5, name: "Eko Prasetyo", email: "eko.prasetyo@astpay.com", role: "Staff Sales", status: "Nonaktif" },
];

const MODULE_LIST = [
    "Dashboard", "Kampanye", "Laporan Sales", "Referral",
    "Form Pengajuan", "Pengaturan", "Manajemen User", "Activity Log"
];

const INITIAL_PERMISSIONS: RolePermission[] = [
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

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<"user" | "perizinan" | "keamanan" | "log">("user");
    const [toast, setToast] = useState({ isVisible: false, message: "" });

    // --- User State ---
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [userForm, setUserForm] = useState({ name: "", email: "", role: "Staff Sales" });

    // --- Perizinan State ---
    const [permissions, setPermissions] = useState<RolePermission[]>(INITIAL_PERMISSIONS);
    const [isSavePerizinanModalOpen, setIsSavePerizinanModalOpen] = useState(false);

    // --- Security State (from old code) ---
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [passwordStep, setPasswordStep] = useState<'input' | 'otp'>('input');

    // --- User Actions ---
    const handleToggleStatus = (id: number) => {
        setUsers(prev => prev.map(u =>
            u.id === id ? { ...u, status: u.status === "Aktif" ? "Nonaktif" : "Aktif" } : u
        ));
        const user = users.find(u => u.id === id);
        setToast({ isVisible: true, message: `Status ${user?.name} berhasil diubah` });
    };

    const handleSaveUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedUser) {
            setUsers(prev => prev.map(u => u.id === selectedUser.id ? { ...u, ...userForm } : u));
            setToast({ isVisible: true, message: "User berhasil diperbarui" });
        } else {
            const newUser: User = { id: Date.now(), ...userForm, status: "Aktif" };
            setUsers([newUser, ...users]);
            setToast({ isVisible: true, message: "User berhasil ditambahkan" });
        }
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
        const newPerms = [...permissions];
        const module = newPerms[roleIdx].modules.find(m => m.name === moduleName);
        if (module) module.checked = !module.checked;
        setPermissions(newPerms);
    };

    const handleResetPermissions = () => {
        setPermissions(JSON.parse(JSON.stringify(INITIAL_PERMISSIONS)));
        setToast({ isVisible: true, message: "Perizinan direset ke pengaturan terakhir" });
    };

    const handleSavePermissions = () => {
        setIsSavePerizinanModalOpen(false);
        setToast({ isVisible: true, message: "Perizinan berhasil disimpan" });
    };

    // --- Security Actions ---
    const handlePasswordSubmit = () => {
        if (is2FAEnabled) setPasswordStep('otp');
        else {
            setIsPasswordModalOpen(false);
            setToast({ isVisible: true, message: "Password berhasil diubah" });
        }
    };

    const handleOTPSuccess = () => {
        setIsPasswordModalOpen(false);
        setToast({ isVisible: true, message: "Password berhasil diubah" });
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
                <button
                    onClick={() => setActiveTab("user")}
                    className={cn(
                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                        activeTab === "user" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"
                    )}
                >
                    <Users size={18} />
                    Manajemen User
                </button>
                <button
                    onClick={() => setActiveTab("perizinan")}
                    className={cn(
                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                        activeTab === "perizinan" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"
                    )}
                >
                    <Shield size={18} />
                    Perizinan
                </button>
                <button
                    onClick={() => setActiveTab("keamanan")}
                    className={cn(
                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                        activeTab === "keamanan" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"
                    )}
                >
                    <Lock size={18} />
                    Keamanan
                </button>
                <button
                    onClick={() => setActiveTab("log")}
                    className={cn(
                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                        activeTab === "log" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-400 hover:text-gray-600"
                    )}
                >
                    <Activity size={18} />
                    Log Aktivitas
                </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm min-h-[500px]">
                {activeTab === "user" && (
                    <div className="p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Kelola Akses User</h2>
                                <p className="text-sm text-gray-500">Daftar user yang memiliki akses ke dashboard</p>
                            </div>
                            <button
                                onClick={() => { setSelectedUser(null); setUserForm({ name: "", email: "", role: "Staff Sales" }); setIsUserModalOpen(true); }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                            >
                                <Plus size={16} />
                                Tambah User Baru
                            </button>
                        </div>

                        <div className="overflow-x-auto border border-gray-50 rounded-xl">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-700 border-b border-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Nama</th>
                                        <th className="px-6 py-4 font-semibold">Email</th>
                                        <th className="px-6 py-4 font-semibold text-center">Role</th>
                                        <th className="px-6 py-4 font-semibold text-center">Status</th>
                                        <th className="px-6 py-4 font-semibold text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {users.map(user => (
                                        <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                                            <td className="px-6 py-4 text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${user.role === 'Supervisor' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Aktif' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-3">
                                                    <button
                                                        onClick={() => { setSelectedUser(user); setUserForm({ name: user.name, email: user.email, role: user.role }); setIsUserModalOpen(true); }}
                                                        className="text-blue-600 hover:text-blue-800 p-1"
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleStatus(user.id)}
                                                        className="text-blue-600 hover:text-blue-800 text-xs font-medium px-2 py-1 bg-blue-50 rounded"
                                                    >
                                                        {user.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                                                    </button>
                                                    <button
                                                        onClick={() => { setSelectedUser(user); setIsDeleteUserModalOpen(true); }}
                                                        className="text-red-600 hover:text-red-800 p-1"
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
                                <h2 className="text-lg font-semibold text-gray-900 text-blue-600">Perizinan</h2>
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

                        <div className="space-y-8">
                            {permissions.map((rolePerm, roleIdx) => (
                                <div key={rolePerm.role} className="space-y-4">
                                    <div className="flex items-center gap-2 text-gray-900 font-bold">
                                        <h3 className="text-base">{rolePerm.role}</h3>
                                    </div>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Kelola akses modul untuk {rolePerm.role}</p>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        {rolePerm.modules.map(module => (
                                            <label
                                                key={module.name}
                                                className={cn(
                                                    "flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer group",
                                                    module.checked
                                                        ? rolePerm.role === 'Supervisor' ? "bg-green-50/50 border-green-200" : "bg-blue-50/50 border-blue-200 font-medium"
                                                        : "bg-gray-50/50 border-gray-100 opacity-60"
                                                )}
                                            >
                                                <div className={cn(
                                                    "w-5 h-5 rounded flex items-center justify-center transition-colors",
                                                    module.checked
                                                        ? rolePerm.role === 'Supervisor' ? "bg-green-500 text-white" : "bg-blue-600 text-white"
                                                        : "bg-white border-2 border-gray-200"
                                                )}>
                                                    {module.checked && <CheckCircle size={14} />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={module.checked}
                                                    onChange={() => handleTogglePermission(roleIdx, module.name)}
                                                />
                                                <span className={cn(
                                                    "text-sm font-medium",
                                                    module.checked ? "text-gray-900" : "text-gray-400"
                                                )}>
                                                    {module.name}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === "keamanan" && (
                    <div className="p-6 space-y-8">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Keamanan Akun</h2>
                            <p className="text-sm text-gray-500">Kelola password dan login utama Anda</p>
                        </div>
                        <div className="divide-y divide-gray-100 rounded-xl border border-gray-100">
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Lock size={20} /></div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900">Ubah Password</h3>
                                        <p className="text-xs text-gray-500">Terakhir diperbarui 2 minggu lalu</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => { setPasswordStep('input'); setIsPasswordModalOpen(true); }}
                                    className="text-sm font-semibold text-blue-600 hover:underline"
                                >
                                    Ubah Sekarang
                                </button>
                            </div>
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Smartphone size={20} /></div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900">2-Step Verification</h3>
                                        <p className="text-xs text-gray-500">Gunakan OTP WhatsApp/Email untuk keamanan ekstra</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                                    className={cn(
                                        "w-12 h-6 rounded-full transition-colors relative",
                                        is2FAEnabled ? "bg-green-500" : "bg-gray-200"
                                    )}
                                >
                                    <div className={cn(
                                        "w-4 h-4 bg-white rounded-full absolute top-1 transition-all",
                                        is2FAEnabled ? "right-1" : "left-1"
                                    )} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "log" && (
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Log Aktivitas</h2>
                                <p className="text-sm text-gray-500">Riwayat aktivitas akun Anda baru-baru ini</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {[
                                { action: "Login Berhasil", time: "Hari ini, 14:20", ip: "192.168.1.1", status: "Sukses" },
                                { action: "Ubah Perizinan Role: Staff Sales", time: "Kemarin, 09:15", ip: "192.168.1.1", status: "Sukses" },
                                { action: "Tambah User Baru: Siti Rahayu", time: "25 Apr 2024, 16:40", ip: "192.168.1.5", status: "Sukses" },
                            ].map((log, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border border-gray-50 rounded-xl bg-gray-50/30">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 border border-gray-100"><Activity size={18} /></div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{log.action}</p>
                                            <p className="text-xs text-gray-500">{log.time} • IP: {log.ip}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-600 uppercase bg-green-50 px-2 py-0.5 rounded tracking-wider">
                                        {log.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* --- Modals --- */}

            {/* User Modal (Add/Edit) */}
            <Modal
                isOpen={isUserModalOpen}
                onClose={() => setIsUserModalOpen(false)}
                title={selectedUser ? "Edit User" : "Tambah User Baru"}
            >
                <form onSubmit={handleSaveUser} className="space-y-4 pt-2">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nama Lengkap</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            placeholder="Contoh: Budi Santoso"
                            value={userForm.name}
                            onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email</label>
                        <input
                            required
                            type="email"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            placeholder="budi@astpay.com"
                            value={userForm.email}
                            onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Role</label>
                        <select
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            value={userForm.role}
                            onChange={e => setUserForm({ ...userForm, role: e.target.value })}
                        >
                            <option>Supervisor</option>
                            <option>Staff Sales</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setIsUserModalOpen(false)}
                            className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Delete User Modal */}
            <Modal
                isOpen={isDeleteUserModalOpen}
                onClose={() => setIsDeleteUserModalOpen(false)}
                title="Hapus User"
            >
                <div className="space-y-6 pt-2">
                    <div className="flex items-center gap-4 text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                        <AlertTriangle size={32} />
                        <p className="text-sm font-medium leading-relaxed">Apakah Anda yakin ingin menghapus user ini? Tindakan ini tidak dapat dibatalkan.</p>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => setIsDeleteUserModalOpen(false)}
                            className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleDeleteUser}
                            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-colors shadow-sm"
                        >
                            Hapus
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Save Perizinan Modal */}
            <Modal
                isOpen={isSavePerizinanModalOpen}
                onClose={() => setIsSavePerizinanModalOpen(false)}
                title="Simpan Perubahan Perizinan"
            >
                <div className="space-y-6 pt-2">
                    <p className="text-sm text-gray-500 leading-relaxed">
                        Apakah Anda yakin ingin menyimpan perubahan perizinan? Perubahan akan berlaku segera untuk semua user dengan role terkait.
                    </p>
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={() => setIsSavePerizinanModalOpen(false)}
                            className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-50"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleSavePermissions}
                            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            Simpan
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Security Modals (inherited) */}
            <Modal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} title={passwordStep === 'input' ? "Ubah Password" : " "}>
                {passwordStep === 'input' ? (
                    <div className="space-y-4 pt-2">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password Baru</label>
                            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Konfirmasi Password Baru</label>
                            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button onClick={handlePasswordSubmit} className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-sm">
                                Lanjut
                            </button>
                        </div>
                    </div>
                ) : (
                    <OTPVerificationStep onSuccess={handleOTPSuccess} />
                )}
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
