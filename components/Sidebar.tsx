'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Megaphone, FileText, Gift, ClipboardCheck, Settings } from "lucide-react";

interface SidebarProps {
    user: {
        role?: {
            name: string | null;
            permissionGroup?: {
                permissions: Array<{ page: string | null }>;
            } | null;
        } | null;
    } | undefined;
}

export function Sidebar({ user }: SidebarProps) {
    const pathname = usePathname();
    const userRole = user?.role?.name || "Staff";
    const permissions = user?.role?.permissionGroup?.permissions || [];
    const isAdmin = userRole === "Admin";

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard, href: "/" },
        { name: "Kampanye", icon: Megaphone, href: "/kampanye" },
        { name: "Laporan Sales", icon: FileText, href: "/laporan-sales" },
        { name: "Referral", icon: Gift, href: "/referral" },
        { name: "Form Pengajuan", icon: ClipboardCheck, href: "/form-pengajuan" },
        ...(isAdmin ? [{ name: "Pengaturan", icon: Settings, href: "/pengaturan-sistem" }] : []),
    ];

    const filteredMenuItems = menuItems.filter(item => {
        if (isAdmin) return true;
        const segment = item.href === "/" ? "dashboard" : item.href.split("/")[1];
        return permissions.some(p => p.page === segment);
    });

    return (
        <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0">
            <div className="p-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">AP</div>
                    <div>
                        <h1 className="font-bold text-gray-900 leading-none">AST PAY</h1>
                        <p className="text-xs text-gray-500">Marketing Internal</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {filteredMenuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                }`}
                        >
                            <item.icon size={20} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 m-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    <p className="text-xs font-semibold text-blue-800">Role: {userRole}</p>
                </div>
                <p className="text-xs text-blue-600">Akses penuh sistem</p>
            </div>
        </div>
    );
}
