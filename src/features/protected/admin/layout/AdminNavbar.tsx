'use client'

import Image from 'next/image'
import avatarProfilePhoto from '@/assets/icons/avatar-profile-photo.png'

export default function AdminNavbar() {
	return (
		<header className='w-full bg-white px-6 py-5 flex items-center justify-between'>
			<h2 className='text-lg font-semibold text-gray-800'>Dashboard</h2>

			<div className='flex items-center gap-4'>
				<div className='flex items-center gap-2'>
					<Image
						src={avatarProfilePhoto}
						alt='Admin'
						width={32}
						height={32}
						className='rounded-full object-cover'
					/>
					<span className='text-sm text-gray-700 font-medium'>Admin</span>
				</div>
			</div>
		</header>
	)
}
