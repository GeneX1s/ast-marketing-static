import { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    subtext: string;
    icon: LucideIcon;
    iconClassName: string;
}

export function StatCard({ title, value, subtext, icon: Icon, iconClassName }: StatCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
                    <p className="text-xs text-gray-400">{subtext}</p>
                </div>
                <div className={`p-3 rounded-lg ${iconClassName}`}>
                    <Icon size={24} />
                </div>
            </div>
        </div>
    );
}

import Link from "next/link";

interface QuickActionProps {
    label: string;
    icon: LucideIcon;
    colorClass: string; // e.g., "text-blue-600 border-blue-200 hover:bg-blue-50"
    href: string;
}

export function QuickAction({ label, icon: Icon, colorClass, href }: QuickActionProps) {
    return (
        <Link href={href} className={`w-full p-4 rounded-xl border-2 flex items-center justify-center gap-3 transition-colors ${colorClass} bg-white`}>
            <Icon size={20} />
            <span className="font-medium">{label}</span>
        </Link>
    );
}
