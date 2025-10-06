'use client'

import { X } from 'lucide-react'
import { useEffect } from 'react'

interface Notification {
	id: number
	title: string
	message: string
	date: string
	type: 'success' | 'warning'
}

interface Props {
	open: boolean
	onClose: () => void
	notifications: Notification[]
	isLoading?: boolean
	isError?: boolean
}

export default function NotificationPanel({
	open,
	onClose,
	notifications,
	isLoading,
	isError,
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
				<div className='flex items-center justify-between border-b px-4 py-3'>
					<h2 className='text-lg font-semibold'>Notifications</h2>
					<button onClick={onClose}>
						<X className='w-5 h-5 text-gray-600 hover:text-gray-800' />
					</button>
				</div>

				<div className='flex-1 overflow-y-auto px-4 py-3 space-y-3'>
					{isLoading ? (
						<p className='text-sm text-gray-500'>Loading notifications...</p>
					) : isError ? (
						<p className='text-sm text-red-500'>Failed to load notifications</p>
					) : notifications.length === 0 ? (
						<p className='text-sm text-gray-500'>No notifications yet</p>
					) : (
						notifications.map(n => (
							<div
								key={n.id}
								className='border rounded-md p-3 hover:bg-gray-50 transition'
							>
								<div className='flex items-center gap-2'>
									<div
										className={`w-1 h-5 rounded-sm ${
											n.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'
										}`}
									/>
									<p className='font-medium'>{n.title}</p>
								</div>
								<p className='text-sm text-gray-600 mt-1'>{n.message}</p>
								<span className='text-xs text-gray-400'>{n.date}</span>
							</div>
						))
					)}
				</div>
			</div>
		</div>
	)
}
