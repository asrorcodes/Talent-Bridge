'use client'

import Image from 'next/image'
import notificationBadge from '@/assets/icons/notification-badge.svg'
import heartIcon from '@/assets/icons/heart.svg'
import OffersDropdown from './OffersDropdown'
import NotificationPanel from './NotificationPanel'
import { useState } from 'react'
import { useNotifications } from '../hooks/useNotifications'

const NavActions = () => {
	const [open, setOpen] = useState(false)

	const { notifications, isLoading, isError, refetch } = useNotifications()

	return (
		<div className='flex items-center gap-2 sm:gap-4'>
			{/* Notifications */}
			<span
				onClick={() => {
					setOpen(true)
					refetch()
				}}
				className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition relative'
			>
				<Image
					src={notificationBadge}
					alt='notification'
					width={20}
					height={20}
					className='w-4 h-4 sm:w-5 sm:h-5'
				/>
				{notifications && notifications.length > 0 && (
					<span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 text-white text-[10px] flex items-center justify-center'>
						{notifications.length}
					</span>
				)}
			</span>

			{/* Favorites */}
			<span className='bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition'>
				<Image
					src={heartIcon}
					alt='favorites'
					width={20}
					height={20}
					className='w-4 h-4 sm:w-5 sm:h-5'
				/>
			</span>

			{/* Offers */}
			<OffersDropdown />

			{/* Notification Panel */}
			<NotificationPanel
				open={open}
				onClose={() => setOpen(false)}
				notifications={
					notifications?.map(n => ({
						id: n.id,
						title: n.title,
						message: n.content,
						date: new Date(n.createdAt).toLocaleString(),
						type: n.isRead ? 'success' : 'warning',
					})) || []
				}
				isLoading={isLoading}
				isError={isError}
			/>
		</div>
	)
}

export default NavActions
