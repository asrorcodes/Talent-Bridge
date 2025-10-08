'use client'

import { X, CheckCheck } from 'lucide-react'
import { useEffect } from 'react'
import { FaCheckSquare } from 'react-icons/fa'

interface Notification {
	id: number
	title: string
	message: string
	date: string
	type: 'success' | 'warning'
	isRead?: boolean
}

interface Props {
	open: boolean
	onClose: () => void
	notifications: Notification[]
	onMarkAllRead: () => void
	onToggleRead: (id: number) => void
}

export default function NotificationPanel({
	open,
	onClose,
	notifications,
	onMarkAllRead,
	onToggleRead,
}: Props) {
	useEffect(() => {
		const handleEsc = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}
		document.addEventListener('keydown', handleEsc)
		return () => document.removeEventListener('keydown', handleEsc)
	}, [onClose])

	return (
		<div
			className={`fixed inset-0 z-50 transition-opacity ${
				open ? 'visible opacity-100' : 'invisible opacity-0'
			}`}
		>
			<div className='absolute inset-0 bg-black/40' onClick={onClose} />

			<div
				className={`absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 flex flex-col ${
					open ? 'translate-x-0' : 'translate-x-full'
				}`}
			>
				{/* Header */}
				<div className='flex items-center justify-between border-b px-4 py-3 bg-[#F9FAFB]'>
					<h2 className='text-lg font-semibold'>Notifications</h2>
					<div className='flex items-center gap-2 sm:gap-3'>
						{/* Mark all as read */}
						<button
							onClick={onMarkAllRead}
							title='Mark all as read'
							className='p-2 flex items-center justify-center rounded-[10px] border border-[#E2E6F5] 
               shadow-[0px_1px_2px_0px_#1823220D] bg-white hover:bg-[#F3F4F6] 
               transition-colors duration-200 active:scale-95'
						>
							<CheckCheck className='w-4 h-4 sm:w-5 sm:h-5 text-[#454F63]' />
						</button>

						{/* Close button */}
						<button
							onClick={onClose}
							title='Close'
							className='p-2 flex items-center justify-center rounded-[10px] border border-[#E2E6F5] 
               shadow-[0px_1px_2px_0px_#1823220D] bg-white hover:bg-[#F3F4F6] 
               transition-colors duration-200 active:scale-95'
						>
							<X className='w-4 h-4 sm:w-5 sm:h-5 text-[#454F63]' />
						</button>
					</div>
				</div>

				{/* List */}
				<div className='flex-1 overflow-y-auto px-2 py-3 space-y-2'>
					{notifications.length === 0 ? (
						<p className='text-sm text-gray-500 px-2'>No notifications yet</p>
					) : (
						notifications.map(n => (
							<div
								key={n.id}
								onClick={() => onToggleRead(n.id)}
								className={`flex flex-col border rounded-lg p-3 cursor-pointer transition 
									${n.isRead ? 'bg-white hover:bg-gray-50' : 'bg-green-50 hover:bg-green-100'}
								`}
							>
								<div className='flex'>
									{/* Left colored line */}
									<div
										className={`w-1 rounded-sm mr-3 ${
											n.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'
										}`}
									/>
									<div className='flex-1'>
										{/* Title */}
										<div className='flex items-center gap-2 font-semibold text-sm sm:text-base'>
											{n.type === 'success' ? (
												<span>
													<FaCheckSquare className='text-green-500' />
												</span>
											) : (
												<span>️👀</span>
											)}
											<span>{n.title}</span>
										</div>

										{/* Message */}
										<p className='text-sm text-gray-600 mt-1'>{n.message}</p>
									</div>
								</div>

								{/* Date */}
								<div className='text-right mt-2 text-xs text-gray-400'>
									{n.date}
								</div>
							</div>
						))
					)}
				</div>
			</div>
		</div>
	)
}
