'use client'
import { useState, useEffect, useRef } from 'react'
import Bro from '@/assets/icons/bro.svg'
import notificationBadge from '@/assets/icons/notification-badge.svg'
import heartIcon from '@/assets/icons/heart.svg'
import Link from 'next/link'
import {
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
import { usePathname } from 'next/navigation'
import Statistic from './statistic/Statistic'

const Navbar: React.FC = () => {
	const [openMenu, setOpenMenu] = useState<'status' | 'profile' | null>(null)
	const [selectedOption, setSelectedOption] = useState('Ready to interview')
	const pathname = usePathname()

	const dropdownRef = useRef<HTMLDivElement>(null)

	// tashqaridan bosilganda yopish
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

	const options = [
		{
			value: 'Ready to interview',
			color: '#2ECC71',
			description:
				"You're actively looking for new work and ready to interview.",
			percentage: '4%',
			icon: <FaRocket className='text-blue-500' />,
		},
		{
			value: 'Open to offers',
			color: '#F39C12',
			description:
				"You're not looking but open to hear about new opportunities.",
			icon: <FaVolumeUp className='text-orange-500' />,
		},
		{
			value: 'Closed to offers',
			color: '#E74C3C',
			description:
				"You're not looking and don't want to hear about new opportunities.",
			icon: <FaLock className='text-red-500' />,
		},
	]

	return (
		<div>
			<div
				className='flex items-center justify-between w-full px-10 py-4 border-b-2 border-[#07B012]'
				style={{
					background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
				}}
			>
				<Link href='/talent/dashboard'>
					<h1 className='text-white text-2xl font-semibold'>Talent bridge</h1>
				</Link>

				<div ref={dropdownRef} className='flex items-center gap-4 relative'>
					{/* Notifications */}
					<span className='bg-[#1C7229] p-3 rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image src={notificationBadge} alt='notification' />
					</span>

					{/* Heart */}
					<span className='bg-[#1C7229] p-3 rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
						<Image src={heartIcon} alt='favorites' />
					</span>

					{/* Status Dropdown */}
					<div className='relative'>
						<button
							className='bg-[#1C7229] px-4 py-3 rounded-[12px] text-white flex items-center gap-2 hover:bg-[#1a5e26] transition w-[230px] justify-between'
							onClick={() =>
								setOpenMenu(openMenu === 'status' ? null : 'status')
							}
						>
							<div className='flex items-center gap-2'>
								<FaCircle
									className='text-xs'
									style={{
										color: options.find(opt => opt.value === selectedOption)
											?.color,
									}}
								/>
								<span className='truncate'>{selectedOption}</span>
							</div>
							<span className='text-xs'>
								{openMenu === 'status' ? (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										{' '}
										<path
											d='M11.9473 10.0467L4.05371 10.0467C3.8603 10.0467 3.75969 9.81099 3.89648 9.67167L6.03418 7.53397L7.34668 6.2205C7.70475 5.86242 8.28841 5.86242 8.64648 6.2205L12.0996 9.67362C12.2388 9.81279 12.1402 10.0463 11.9473 10.0467Z'
											fill='white'
											stroke='white'
										/>{' '}
									</svg>
								) : (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										{' '}
										<path
											d='M4.05273 5.95333H11.9463C12.1397 5.95333 12.2403 6.18901 12.1035 6.32833L9.96582 8.46603L8.65332 9.7795C8.29525 10.1376 7.71159 10.1376 7.35352 9.7795L3.90039 6.32638C3.76122 6.1872 3.85978 5.95368 4.05273 5.95333Z'
											fill='white'
											stroke='white'
										/>{' '}
									</svg>
								)}
							</span>
						</button>

						{openMenu === 'status' && (
							<div className='absolute right-0 mt-2 w-[400px] bg-white rounded-[12px] shadow-xl z-10 border'>
								{options.map(option => (
									<div
										key={option.value}
										className={`p-3 cursor-pointer ${
											selectedOption === option.value ? 'bg-gray-50' : ''
										}`}
										onClick={() => {
											setSelectedOption(option.value)
											setOpenMenu(null)
										}}
									>
										<div className='flex items-start gap-3 border rounded-lg p-3 hover:bg-green-50'>
											<span>{option.icon}</span>
											<div className='flex-1'>
												<div className='flex justify-between'>
													<p className='font-medium'>{option.value}</p>
													{option.percentage && (
														<span className='text-xs bg-green-100 px-2 py-1 rounded-full'>
															{option.percentage}
														</span>
													)}
												</div>
												<p className='text-sm text-gray-600'>
													{option.description}
												</p>
											</div>
											<FaCircle
												className='text-xs'
												style={{ color: option.color }}
											/>
										</div>
									</div>
								))}
							</div>
						)}
					</div>

					{/* Profile Dropdown */}
					<div className='relative'>
						<div
							className='flex items-center gap-3 bg-[#1C7229] px-4 py-2 rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'
							onClick={() =>
								setOpenMenu(openMenu === 'profile' ? null : 'profile')
							}
						>
							<Image
								src={Bro}
								alt='Profile'
								width={28}
								height={28}
								className='rounded-full border-2 border-blue-100'
							/>
							<span className='text-xs text-white'>
								{openMenu === 'profile' ? (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										{' '}
										<path
											d='M11.9473 10.0467L4.05371 10.0467C3.8603 10.0467 3.75969 9.81099 3.89648 9.67167L6.03418 7.53397L7.34668 6.2205C7.70475 5.86242 8.28841 5.86242 8.64648 6.2205L12.0996 9.67362C12.2388 9.81279 12.1402 10.0463 11.9473 10.0467Z'
											fill='white'
											stroke='white'
										/>{' '}
									</svg>
								) : (
									<svg
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										{' '}
										<path
											d='M4.05273 5.95333H11.9463C12.1397 5.95333 12.2403 6.18901 12.1035 6.32833L9.96582 8.46603L8.65332 9.7795C8.29525 10.1376 7.71159 10.1376 7.35352 9.7795L3.90039 6.32638C3.76122 6.1872 3.85978 5.95368 4.05273 5.95333Z'
											fill='white'
											stroke='white'
										/>{' '}
									</svg>
								)}
							</span>
						</div>

						{openMenu === 'profile' && (
							<div className='absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-20 border'>
								<div className='p-4 border-b'>
									<div className='flex items-center gap-3'>
										<Image
											src={Bro}
											alt='Profile'
											width={40}
											height={40}
											className='rounded-full border-2 border-blue-100'
										/>
										<div>
											<h3 className='font-medium'>John Doe</h3>
											<p className='text-xs text-gray-500'>john@example.com</p>
										</div>
									</div>
								</div>

								<div className='py-1'>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50'
									>
										<FaUser /> Edit Profile
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50'
									>
										<FaCog /> Settings
									</Link>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50'
									>
										<FaTrophy /> Achievements
									</Link>
								</div>

								<div className='py-1 border-t'>
									<Link
										href='#'
										className='flex items-center gap-3 px-4 py-2 hover:bg-gray-50'
									>
										<FaQuestionCircle /> Help Center
									</Link>
								</div>

								<div className='py-1 border-t'>
									<button className='w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-gray-50'>
										<FaSignOutAlt /> Logout
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			{pathname === '/talent/dashboard' && <Statistic />}
		</div>
	)
}

export default Navbar
