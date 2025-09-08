'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/assets/icons/Logo.png'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

const Navbar: React.FC = () => {
	const pathname = usePathname()
	const navItems = [
		{ name: 'Home', href: '/' },
		{ name: 'Career', href: '/career' },
		{ name: 'Candidates', href: '/candidate' },
		{ name: 'About us', href: '/about' },
	]

	return (
		<div className='flex items-center justify-between w-full px-10 py-4 bg-white border-b border-gray-200 shadow-sm'>
			<div className='flex items-center gap-12'>
				<Link href='/'>
					<Image src={Logo} alt='Logo' />
				</Link>
				<ul className='flex items-center gap-8'>
					{navItems.map(item => (
						<li key={item.href}>
							<Link
								href={item.href}
								className={`text-sm font-medium transition-colors duration-200 ${
									pathname === item.href
										? 'text-green-600'
										: 'text-gray-800 hover:text-green-600'
								}`}
							>
								{item.name}
							</Link>
						</li>
					))}
				</ul>
			</div>
			<div className='flex items-center gap-4'>
				<Select defaultValue='en' name='language'>
					<SelectTrigger className='w-[72px] h-8 text-sm font-medium'>
						<SelectValue placeholder='Select language' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='en'>EN</SelectItem>
						<SelectItem value='ru'>RU</SelectItem>
						<SelectItem value='uz'>UZ</SelectItem>
					</SelectContent>
				</Select>
				<Link href='/talent/dashboard'>
					<button className='py-2 px-5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-md'>
						Get started
					</button>
				</Link>
			</div>
		</div>
	)
}

export default Navbar
