'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { LogOut, Settings, User } from 'lucide-react'

export default function AdminHeader() {
    const [isOpen, setIsOpen] = useState(false)

    const handleLogout = async () => {
        try {
            await fetch('/api/admin/session', {
                method: 'DELETE',
            })
            window.location.href = '/admin/login'
        } catch (error) {
            console.error('Logout failed:', error)
        }
    }

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Salsabil Admin</h1>
                        <p className="text-sm text-gray-600">Restaurant Management Dashboard</p>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="sm">
                            <User className="h-4 w-4 mr-2" />
                            Admin User
                        </Button>

                        <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                        </Button>

                        <Button variant="ghost" size="sm" onClick={handleLogout}>
                            <LogOut className="h-4 w-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}

