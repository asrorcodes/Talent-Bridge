'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { IoDocumentText, IoHome, IoMedalSharp } from 'react-icons/io5'
import { TbMessageFilled } from 'react-icons/tb'
import { FaCompass, FaUser } from 'react-icons/fa'

const menuItems = [
	{
		label: 'Home',
		href: '/talent/dashboard',
		icon: <IoHome className='text-xl' />,
	},
	{
		label: 'Assessments',
		href: '/talent/assessments',
		icon: <IoDocumentText className='text-xl' />,
	},
	{
		label: 'Achievements',
		href: '/talent/achievements',
		icon: <IoMedalSharp className='text-xl' />,
	},
	{
		label: 'Messages',
		href: '/talent/messages',
		icon: <TbMessageFilled className='text-xl' />,
	},
	{
		label: 'Discover',
		href: '/talent/discover',
		icon: <FaCompass className='text-xl' />,
	},
	{
		label: 'Profile',
		href: '/talent/profile',
		icon: <FaUser className='text-xl' />,
	},
]

const SideBar = () => {
	const pathname = usePathname()

	return (
		<div className='w-64 min-h-screen p-4'>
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
