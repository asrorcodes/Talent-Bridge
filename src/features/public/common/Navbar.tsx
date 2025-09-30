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
	const [isMenuOpen, setIsMenuOpen] = useState(false)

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

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen)
	}

	return (
		<>
			<div className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-10 py-4 bg-white border-b border-gray-200 shadow-sm relative'>
				{/* Logo */}
				<div className='flex items-center gap-4 lg:gap-12'>
					<Link href='/' className='flex-shrink-0'>
						<Image src={Logo} alt='Logo' width={120} height={40} />
					</Link>

					{/* Desktop Navigation */}
					<ul className='hidden lg:flex items-center gap-8'>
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

				{/* Desktop Actions */}
				<div className='hidden md:flex items-center gap-3'>
					<LanguageSwitcher />
					<button
						onClick={handleGetStarted}
						className='h-9 px-4 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors border border-green-600 shadow-sm'
					>
						Get started
					</button>
				</div>

				{/* Mobile Menu Button */}
				<div className='flex md:hidden items-center gap-2'>
					<LanguageSwitcher />
					<button
						onClick={toggleMenu}
						className='p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500'
						aria-expanded='false'
					>
						<span className='sr-only'>Open main menu</span>
						{/* Hamburger icon */}
						<svg
							className='h-6 w-6'
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							aria-hidden='true'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M4 6h16M4 12h16M4 18h16'
							/>
						</svg>
					</button>
				</div>
			</div>

			{/* Mobile Menu */}
			<div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
				<div className='px-4 pt-2 pb-4 bg-white border-b border-gray-200 shadow-sm'>
					<ul className='flex flex-col space-y-3'>
						{navItems.map(item => (
							<li key={item.href}>
								<Link
									href={item.href}
									className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
										pathname === item.href
											? 'text-green-600 bg-green-50'
											: 'text-gray-800 hover:text-green-600 hover:bg-gray-50'
									}`}
									onClick={() => setIsMenuOpen(false)}
								>
									{item.name}
								</Link>
							</li>
						))}
						<li className='pt-2'>
							<button
								onClick={() => {
									handleGetStarted()
									setIsMenuOpen(false)
								}}
								className='w-full text-center h-10 px-4 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors border border-green-600 shadow-sm'
							>
								Get started
							</button>
						</li>
					</ul>
				</div>
			</div>
		</>
	)
}

export default Navbar
