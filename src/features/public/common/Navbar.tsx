'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Logo from '@/assets/icons/Logo.png'
import LanguageSwitcher from './LanguageSwitcher'

const Navbar: React.FC = () => {
	const pathname = usePathname()
	const router = useRouter()
	const [isLoggedIn, setIsLoggedIn] = useState(false)

	useEffect(() => {
		const token = localStorage.getItem('accessToken')
		setIsLoggedIn(!!token)
	}, [])

	const navItems = [
		{ name: 'Home', href: '/' },
		{ name: 'Career', href: '/career' },
		{ name: 'Candidates', href: '/candidate' },
		{ name: 'About us', href: '/about' },
	]

	const handleGetStarted = () => {
		if (isLoggedIn) {
			router.push('/talent/dashboard')
		} else {
			router.push('/talent/sign-up')
		}
	}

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

			<div className='flex items-center gap-3'>
				<LanguageSwitcher />
				<button
					onClick={handleGetStarted}
					className='h-9 px-4 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors border border-green-600 shadow-sm'
				>
					{isLoggedIn ? 'Dashboard' : 'Get started'}
				</button>
			</div>
		</div>
	)
}

export default Navbar
