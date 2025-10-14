'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
	LayoutDashboard,
	Users,
	Building2,
	Medal,
	Compass,
	ClipboardList,
	Shield,
	Briefcase,
	LogOut,
} from 'lucide-react'
import { useLogout } from '../login/hooks/useLogout'

const menuItems = [
	{ name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
	{ name: 'Talents', icon: Users, href: '/admin/talents' },
	{ name: 'HR', icon: Briefcase, href: '/admin/hr' },
	{ name: 'Company', icon: Building2, href: '/admin/company' },
	{ name: 'Assessments', icon: ClipboardList, href: '/admin/assessments' },
	{ name: 'Discover', icon: Compass, href: '/admin/discover' },
	{ name: 'Plan', icon: Shield, href: '/admin/plan' },
	{ name: 'Role', icon: Medal, href: '/admin/role' },
	{ name: 'Badge', icon: Medal, href: '/admin/badge' },
]

export default function AdminSidebar() {
	const pathname = usePathname()
	const logout = useLogout()

	return (
		<aside className='hidden lg:flex flex-col justify-between w-64 h-screen p-4 border-r bg-white'>
			<div>
				<h1 className='text-2xl font-bold text-green-600 mb-4 px-2 pb-3'>
					Talent bridge
				</h1>

				<nav className='space-y-2'>
					{menuItems.map(({ name, href, icon: Icon }) => {
						const isActive = pathname.startsWith(href)
						return (
							<Link
								key={href}
								href={href}
								className={`flex items-center gap-3 p-2 rounded-md transition-colors ${
									isActive
										? 'text-[#282F3D]'
										: 'text-[#99A7C4] hover:text-[#282F3D]'
								}`}
							>
								<Icon
									size={20}
									strokeWidth={1.8}
									className={`transition-colors ${
										isActive ? 'text-[#282F3D]' : 'text-[#99A7C4]'
									}`}
								/>
								<span className='font-medium text-base leading-6 tracking-[0.16px]'>
									{name}
								</span>
							</Link>
						)
					})}
				</nav>
			</div>

			{/* Exit button */}
			<button
				className='flex items-center gap-3 px-2 text-red-500 hover:text-red-600 transition-colors'
				onClick={() => logout()}
			>
				<LogOut size={20} strokeWidth={1.8} />
				<span className='font-medium text-base leading-6 tracking-[0.16px]'>
					Exit
				</span>
			</button>
		</aside>
	)
}
