'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
	FaUser,
	FaTrophy,
	FaSignOutAlt,
	FaCog,
	FaQuestionCircle,
} from 'react-icons/fa'
import profileCircle from '@/assets/icons/profile-circle.svg'
import { useLogout } from '../../login/hooks/useLogout'

interface Props {
	profile: any
}

const ProfileDropdown: React.FC<Props> = ({ profile }) => {
	const [open, setOpen] = useState(false)
	const logout = useLogout()
	const dropdownRef = useRef<HTMLDivElement>(null)

	// 🔹 Tashqariga bosilganda yopish
	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(e.target as Node)
			) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', handleClickOutside)
		return () => document.removeEventListener('mousedown', handleClickOutside)
	}, [])

	return (
		<div className='relative' ref={dropdownRef}>
			{/* 🔹 Tugma */}
			<div
				className='flex items-center gap-2 sm:gap-3 bg-[#1C7229] px-3 sm:px-4 py-1.5 sm:py-2 
                           rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'
				onClick={() => setOpen(!open)}
			>
				<Image
					src={profile?.profileImageUrl || profileCircle}
					alt='Profile'
					width={28}
					height={28}
					className='rounded-full border-2 border-blue-100 w-6 h-6 sm:w-7 sm:h-7'
				/>
				<svg
					width='16'
					height='16'
					viewBox='0 0 16 16'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
					className={`transition-transform ${open ? 'rotate-180' : ''}`}
				>
					<path d='M4 6h8l-4 4-4-4z' fill='white' />
				</svg>
			</div>

			{/* 🔹 Dropdown */}
			{open && (
				<div className='absolute right-0 mt-2 w-56 sm:w-64 bg-white rounded-lg shadow-xl z-50 border animate-in fade-in-0 zoom-in-95'>
					{/* Profil ma’lumotlari */}
					<div className='p-3 sm:p-4 border-b'>
						<div className='flex items-center gap-3'>
							<Image
								src={profile?.profileImageUrl || profileCircle}
								alt='Profile'
								width={40}
								height={40}
								className='rounded-full w-8 h-8 sm:w-10 sm:h-10 border border-blue-100 bg-black'
							/>
							<div className='flex-1'>
								<h3 className='font-medium text-sm sm:text-base'>
									{profile?.firstName} {profile?.lastName}
								</h3>
								<p className='text-xs text-gray-500 truncate'>
									{profile?.email}
								</p>
								<p className='text-[11px] text-gray-400 truncate'>
									{profile?.roles?.[0]?.name || 'User'}
								</p>
							</div>
						</div>
					</div>

					{/* 🔹 Linklar */}
					<div className='py-1'>
						<Link
							href='/talent/profile'
							className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
							onClick={() => setOpen(false)}
						>
							<FaUser size={14} /> Edit Profile
						</Link>
						<Link
							href='/talent/achievements'
							className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
							onClick={() => setOpen(false)}
						>
							<FaTrophy size={14} /> Achievements
						</Link>
						<Link
							href='#'
							className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
							onClick={() => setOpen(false)}
						>
							<FaCog size={14} /> Settings
						</Link>
						<Link
							href='#'
							className='flex items-center gap-3 px-3 sm:px-4 py-2 hover:bg-gray-50 text-sm sm:text-base'
							onClick={() => setOpen(false)}
						>
							<FaQuestionCircle size={14} /> Help
						</Link>
					</div>

					{/* 🔹 Logout */}
					<div className='py-1 border-t'>
						<button
							onClick={() => {
								logout()
								setOpen(false)
							}}
							className='w-full flex items-center gap-3 px-3 sm:px-4 py-2 text-red-600 hover:bg-gray-50 text-sm sm:text-base'
						>
							<FaSignOutAlt size={14} /> Logout
						</button>
					</div>
				</div>
			)}
		</div>
	)
}

export default ProfileDropdown
