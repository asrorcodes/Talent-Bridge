'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Filled-style icons
import { IoHome } from 'react-icons/io5'
import {
	IoPeopleSharp,
	IoBriefcaseSharp,
	IoCalendarSharp,
	IoWalletSharp,
	IoPricetagsSharp,
	IoTimeSharp,
} from 'react-icons/io5'

const menuItems = [
	{
		label: 'Dashboard',
		href: '/hr/dashboard',
		icon: <IoHome className='text-xl' />,
	},
	{
		label: 'Talents',
		href: '/hr/talents',
		icon: <IoPeopleSharp className='text-xl' />, // Filled version of people
	},
	{
		label: 'Jobs',
		href: '/hr/jobs',
		icon: <IoBriefcaseSharp className='text-xl' />,
	},
	{
		label: 'Calender',
		href: '/hr/calendar',
		icon: <IoCalendarSharp className='text-xl' />,
	},
	{
		label: 'My plan',
		href: '/hr/my-plan',
		icon: <IoWalletSharp className='text-xl' />, // Represents plan/budget
	},
	{
		label: 'Pricing',
		href: '/hr/pricing',
		icon: <IoPricetagsSharp className='text-xl' />,
	},
	{
		label: 'Time off',
		href: '/hr/time-off',
		icon: <IoTimeSharp className='text-xl' />,
	},
]

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='w-64 min-h-screen p-4'>
			<nav className='space-y-2'>
				{menuItems.map(item => {
					const isActive = pathname === item.href
					return (
						<Link
							key={item.href}
							href={item.href}
							className={`flex items-center gap-3 p-2 rounded-md transition-colors hover:text-[#282F3D]
								${isActive ? 'text-[#282F3D] ' : 'text-[#99A7C4] '}`}
						>
							{item.icon}
							<span className='text-sm'>{item.label}</span>
						</Link>
					)
				})}
			</nav>
		</div>
	)
}

export default SideBar
