'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
    LayoutDashboard,
    Calendar,
    Users,
    Settings,
    Table,
    Clock,
    BarChart3,
    FileText,
    Menu,
    Utensils,
} from 'lucide-react'

const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Reservations', href: '/admin/reservations', icon: Calendar },
    { name: 'Menu', href: '/admin/menu', icon: Utensils },
    { name: 'Calendar', href: '/admin/calendar', icon: BarChart3 },
    { name: 'Availability', href: '/admin/availability', icon: Clock },
    { name: 'Tables', href: '/admin/tables', icon: Table },
    { name: 'Blackouts', href: '/admin/blackouts', icon: FileText },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
    { name: 'Users', href: '/admin/users', icon: Users },
]

export default function AdminSidebar() {
    const pathname = usePathname()

    return (
        <div className="w-64 bg-white shadow-sm h-screen">
            <nav className="mt-8 px-4">
                <ul className="space-y-2">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                                        isActive
                                            ? 'bg-orange-100 text-orange-700'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    )}
                                >
                                    <item.icon className="h-5 w-5 mr-3" />
                                    {item.name}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </div>
    )
}

