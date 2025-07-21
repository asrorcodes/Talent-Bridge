'use client'
import { useState } from 'react'
import Bro from '@/assets/icons/bro.svg'
import Link from 'next/link'

import {
	FaHeart,
	FaBell,
	FaRocket,
	FaLock,
	FaVolumeUp,
	FaCircle,
	FaUser,
	FaSignOutAlt,
	FaCog,
	FaTrophy,
	FaBullhorn,
	FaQuestionCircle,
} from 'react-icons/fa'
import Image from 'next/image'
import { Statistic } from './index'
import { usePathname } from 'next/navigation'

const Navbar: React.FC = () => {
	const pathname = usePathname()
	const [isProfileOpen, setIsProfileOpen] = useState(false)

	return (
		<div>
			<div
				className='flex items-center justify-between w-full px-10 py-4 border-b-2 border-[#07B012]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				<Link href='/hr/dashboard'>
					<h1 className='text-white text-2xl font-semibold'>Talent bridge</h1>
				</Link>
				<div className='flex items-center gap-4 relative'>
					<span className='bg-[#1C7229] p-3 rounded-lg text-white hover:bg-[#1a5e26] transition-colors cursor-pointer'>
						<FaBell className='text-xl' />
					</span>
					<span className='bg-[#1C7229] p-3 rounded-lg text-white hover:bg-[#1a5e26] transition-colors cursor-pointer'>
						<FaHeart className='text-lg' />
					</span>

					{/* Profile Dropdown */}
					<div className='relative'>
						<div
							className='flex justify-between items-center gap-3 bg-[#1C7229] px-4 py-2 rounded-lg cursor-pointer hover:bg-[#1a5e26] transition-colors'
							onClick={() => setIsProfileOpen(!isProfileOpen)}
						>
							<div className='flex items-center gap-2'>
								<Image
									src={Bro}
									alt='Profile'
									width={28}
									height={28}
									className='rounded-full border-2 border-blue-100'
								/>
							</div>
							<span className='text-xs text-white'>
								{isProfileOpen ? '▲' : '▼'}
							</span>
						</div>
						{isProfileOpen && (
							<div className='absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-20 border border-gray-100 overflow-hidden'>
								{/* Profile Header */}
								<div className='p-4 border-b border-gray-100'>
									<div className='flex items-center gap-3'>
										<Image
											src={Bro}
											alt='Profile'
											width={40}
											height={40}
											className='rounded-full border-2 border-blue-100'
										/>
										<div>
											<h3 className='font-medium text-gray-900'>John Doe</h3>
											<p className='text-xs text-gray-500'>john@example.com</p>
										</div>
									</div>
								</div>

								{/* Personal Section */}
								<div className='py-1'>
									<h4 className='px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider'>
										Personal
									</h4>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaUser className='text-gray-500 flex-shrink-0' />
										<span>Edit Profile</span>
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaCog className='text-gray-500 flex-shrink-0' />
										<span>Settings</span>
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaBell className='text-gray-500 flex-shrink-0' />
										<span>Notifications</span>
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaTrophy className='text-gray-500 flex-shrink-0' />
										<span>Achievements</span>
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaBullhorn className='text-gray-500 flex-shrink-0' />
										<span>Referrals</span>
									</Link>
								</div>

								{/* Support Section */}
								<div className='py-1 border-t border-gray-100'>
									<h4 className='px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider'>
										Support
									</h4>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50'
										onClick={() => setIsProfileOpen(false)}
									>
										<FaQuestionCircle className='text-gray-500 flex-shrink-0' />
										<span>Help Center</span>
									</Link>
								</div>

								{/* Logout */}
								<div className='py-1 border-t border-gray-100'>
									<button
										onClick={() => {
											alert('Logging out...')
											setIsProfileOpen(false)
										}}
										className='w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-50'
									>
										<FaSignOutAlt className='text-red-500 flex-shrink-0' />
										<span>Logout</span>
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
			{pathname === '/hr/dashboard' ? <Statistic /> : ''}
		</div>
	)
}

export default Navbar
