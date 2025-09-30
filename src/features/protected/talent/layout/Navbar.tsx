'use client'
import { useState, useRef, useEffect } from 'react'
import profileCircle from '@/assets/icons/profile-circle.svg'
import notificationBadge from '@/assets/icons/notification-badge.svg'
import heartIcon from '@/assets/icons/heart.svg'
import Link from 'next/link'
import { FaUser, FaSignOutAlt, FaTrophy, FaBars, FaTimes } from 'react-icons/fa'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Statistic from './statistic/Statistic'
import { useLogout } from '../login/hooks/useLogout'
import { MobileSideBar } from './SideBar'
import { useProfile } from '../dashboard/hooks/useProfile'

const Navbar: React.FC = () => {
	const [openMenu, setOpenMenu] = useState<'status' | 'profile' | null>(null)
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

	const pathname = usePathname()
	const logout = useLogout()
	const dropdownRef = useRef<HTMLDivElement>(null)

	// Faqat API dan profile ma'lumotlarini olish
	const { data: profile, isLoading, error } = useProfile()

	// Click outside handler
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setOpenMenu(null)
			}
		}
		document.addEventListener('mousedown', handleClickOutside)
		return () => document.removeEventListener('mousedown', handleClickOutside)
	}, [])

	// Loading holati
	if (isLoading) {
		return (
			<div
				className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-b border-[#FFFFFF1A]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				<button className='lg:hidden text-white p-2 opacity-0'>
					<FaBars size={20} />
				</button>

				<Link href='/talent/dashboard'>
					<h1 className='text-white text-lg sm:text-xl lg:text-2xl font-semibold'>
						Talent bridge
					</h1>
				</Link>

				<div className='flex items-center gap-2 sm:gap-4'>
					<div className='animate-pulse bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] w-8 h-8 sm:w-10 sm:h-10'></div>
					<div className='animate-pulse bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] w-8 h-8 sm:w-10 sm:h-10'></div>
					<div className='animate-pulse bg-[#1C7229] px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[12px] w-20 h-8 sm:w-24 sm:h-10'></div>
				</div>
			</div>
		)
	}

	// Xatolik holati - oddiy navbar ko'rsatish, profile rasmisiz
	if (error) {
		console.error('Profile loading error:', error)
		return (
			<div
				className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-b border-[#FFFFFF1A]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				<button className='lg:hidden text-white p-2'>
					<FaBars size={20} />
				</button>

				<Link href='/talent/dashboard'>
					<h1 className='text-white text-lg sm:text-xl lg:text-2xl font-semibold'>
						Talent bridge
					</h1>
				</Link>

				<div className='flex items-center gap-2 sm:gap-4'>
					<span className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image
							src={notificationBadge}
							alt='notification'
							width={20}
							height={20}
							className='w-4 h-4 sm:w-5 sm:h-5'
						/>
					</span>

					<span className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image
							src={heartIcon}
							alt='favorites'
							width={20}
							height={20}
							className='w-4 h-4 sm:w-5 sm:h-5'
						/>
					</span>

					<div className='bg-[#1C7229] px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[12px]'>
						<Image
							src={profileCircle}
							alt='Profile'
							width={28}
							height={28}
							className='rounded-full w-6 h-6 sm:w-7 sm:h-7'
						/>
					</div>
				</div>
			</div>
		)
	}

	return (
		<>
			<div
				className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-b border-[#FFFFFF1A]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				{/* Mobile Menu Button */}
				<button
					className='lg:hidden text-white p-2'
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					{mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
				</button>

				<Link href='/talent/dashboard'>
					<h1 className='text-white text-lg sm:text-xl lg:text-2xl font-semibold'>
						Talent bridge
					</h1>
				</Link>

				<div
					ref={dropdownRef}
					className='flex items-center gap-2 sm:gap-4 relative'
				>
					{/* Notifications */}
					<span className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image
							src={notificationBadge}
							alt='notification'
							width={20}
							height={20}
							className='w-4 h-4 sm:w-5 sm:h-5'
						/>
					</span>

					{/* Heart */}
					<span className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image
							src={heartIcon}
							alt='favorites'
							width={20}
							height={20}
							className='w-4 h-4 sm:w-5 sm:h-5'
						/>
					</span>

					{/* Profile Dropdown */}
					<div className='relative'>
						<div
							className='flex items-center gap-2 sm:gap-3 bg-[#1C7229] px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'
							onClick={() =>
								setOpenMenu(openMenu === 'profile' ? null : 'profile')
							}
						>
							<Image
								src={profile?.profileImageUrl || profileCircle}
								alt='Profile'
								width={28}
								height={28}
								className='rounded-full border-2 border-blue-100 w-6 h-6 sm:w-7 sm:h-7'
								onError={e => {
									// Agar rasm yuklanmasa, default rasmni ko'rsatish
									e.currentTarget.src = profileCircle
								}}
							/>
							<span className='text-white hidden sm:block'>
								{openMenu === 'profile' ? (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M11.9473 10.0467L4.05371 10.0467C3.8603 10.0467 3.75969 9.81099 3.89648 9.67167L6.03418 7.53397L7.34668 6.2205C7.70475 5.86242 8.28841 5.86242 8.64648 6.2205L12.0996 9.67362C12.2388 9.81279 12.1402 10.0463 11.9473 10.0467Z'
											fill='white'
											stroke='white'
										/>
									</svg>
								) : (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M4.05273 5.95333H11.9463C12.1397 5.95333 12.2403 6.18901 12.1035 6.32833L9.96582 8.46603L8.65332 9.7795C8.29525 10.1376 7.71159 10.1376 7.35352 9.7795L3.90039 6.32638C3.76122 6.1872 3.85978 5.95368 4.05273 5.95333Z'
											fill='white'
											stroke='white'
										/>
									</svg>
								)}
							</span>
						</div>

						{openMenu === 'profile' && profile && (
							<div className='absolute right-0 mt-2 w-56 sm:w-64 bg-white rounded-lg shadow-xl z-50 border'>
								{/* User Info */}
								<div className='p-3 sm:p-4 border-b'>
									<div className='flex items-center gap-3'>
										<Image
											src={profile.profileImageUrl || profileCircle}
											alt='Profile'
											width={40}
											height={40}
											className='rounded-full border-2 border-blue-100 bg-black w-8 h-8 sm:w-10 sm:h-10'
											onError={e => {
												e.currentTarget.src = profileCircle
											}}
										/>
										<div className='flex-1 min-w-0'>
											<h3 className='font-medium text-sm sm:text-base truncate'>
												{profile.firstName} {profile.lastName}
											</h3>
											<p className='text-xs text-gray-500 truncate'>
												{/* Email localStorage da bo'lishi mumkin, lekin biz faqat API dan foydalanamiz */}
												User
											</p>
											<p className='text-[11px] text-gray-400 truncate'>
												{profile.roles?.[0]?.name || 'User'}
											</p>
										</div>
									</div>
								</div>

								{/* Menu */}
								<div className='py-1'>
									<Link
										href='/talent/profile'
										className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
										onClick={() => setOpenMenu(null)}
									>
										<FaUser size={14} /> Edit Profile
									</Link>
									<Link
										href='/talent/achievements'
										className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
										onClick={() => setOpenMenu(null)}
									>
										<FaTrophy size={14} /> Achievements
									</Link>
								</div>

								{/* Logout */}
								<div className='py-1 border-t'>
									<button
										onClick={() => {
											logout()
											setOpenMenu(null)
										}}
										className='w-full flex items-center gap-3 px-3 sm:px-4 py-2 text-red-600 hover:bg-gray-50 text-sm sm:text-base'
									>
										<FaSignOutAlt size={14} /> Logout
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Mobile Menu Overlay */}
			{mobileMenuOpen && (
				<div className='lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50'>
					<div className='fixed left-0 top-0 bottom-0 w-64 bg-white z-50'>
						<div className='p-4 border-b'>
							<div className='flex items-center justify-between'>
								<h2 className='text-lg font-semibold'>Menu</h2>
								<button
									onClick={() => setMobileMenuOpen(false)}
									className='p-2'
								>
									<FaTimes size={20} />
								</button>
							</div>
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
