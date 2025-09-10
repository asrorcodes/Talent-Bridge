'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
	IoHome,
	IoPeopleSharp,
	IoBriefcaseSharp,
	IoCalendarSharp,
	IoWalletSharp,
	IoPricetagsSharp,
	IoDocumentText,
} from 'react-icons/io5'
import { RiMoneyDollarCircleFill } from 'react-icons/ri'

const menuItems = [
	{
		label: 'Dashboard',
		href: '/hr/dashboard',
		icon: <IoHome className='text-xl' />,
	},
	{
		label: 'Talents',
		href: '/hr/talents',
		icon: <IoPeopleSharp className='text-xl' />,
	},
	{
		label: 'Jobs',
		href: '/hr/jobs',
		icon: <IoBriefcaseSharp className='text-xl' />,
	},
	{
		label: 'My assessments',
		href: '/hr/assessments',
		icon: <IoDocumentText className='text-xl' />,
	},
	{
		label: 'Calendar',
		href: '/hr/calendar',
		icon: <IoCalendarSharp className='text-xl' />,
	},
	{
		label: 'My plan',
		href: '/hr/my-plan',
		icon: <IoWalletSharp className='text-xl' />,
	},
	{
		label: 'Pricing',
		href: '/hr/pricing',
		icon: <IoPricetagsSharp className='text-xl' />,
	},
	{
		label: 'Payment history',
		href: '/hr/payment-history',
		icon: <RiMoneyDollarCircleFill className='text-xl' />,
	},
]

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='w-64 min-h-screen'>
			<nav className='space-y-2'>
				{menuItems.map(item => {
					const isActive = pathname.startsWith(item.href)
					return (
						<Link
							key={item.href}
							href={item.href}
							className={`flex items-center gap-3 p-2 rounded-md transition-colors hover:text-[#282F3D]
								${isActive ? 'text-[#282F3D]' : 'text-[#99A7C4]'}`}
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
