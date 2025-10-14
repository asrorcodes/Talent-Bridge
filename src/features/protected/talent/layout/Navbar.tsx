'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FaBars, FaTimes } from 'react-icons/fa'
import { usePathname } from 'next/navigation'
import Statistic from './statistic/Statistic'
import { MobileSideBar } from './SideBar'
import { useProfile } from '../dashboard/hooks/useProfile'
import NavActions from './components/NavActions'
import ProfileDropdown from './components/ProfileDropdown'

const Navbar = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const pathname = usePathname()
	const { data: profile, isLoading } = useProfile()

	return (
		<>
			<header
				className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-b border-[#FFFFFF1A]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				{/* Mobile Menu */}
				<button
					className='lg:hidden text-white p-2'
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					{mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
				</button>

				{/* Logo */}
				<Link href='/talent/dashboard'>
					<h1 className='text-white text-lg sm:text-xl lg:text-2xl font-semibold max-sm:hidden'>
						Talent bridge
					</h1>
				</Link>

				{/* Actions */}
				<div className='flex items-center gap-3 sm:gap-5'>
					<NavActions />
					<ProfileDropdown profile={profile} />
				</div>
			</header>

			{/* Mobile Overlay */}
			{mobileMenuOpen && (
				<div className='lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50'>
					<div className='fixed left-0 top-0 bottom-0 w-64 bg-white z-50'>
						<div className='p-4 border-b flex justify-between items-center'>
							<h2 className='text-lg font-semibold'>Menu</h2>
							<button onClick={() => setMobileMenuOpen(false)}>
								<FaTimes size={20} />
							</button>
						</div>
						<MobileSideBar onItemClick={() => setMobileMenuOpen(false)} />
					</div>
				</div>
			)}

			{pathname === '/talent/dashboard' && <Statistic />}
		</>
	)
}

export default Navbar
