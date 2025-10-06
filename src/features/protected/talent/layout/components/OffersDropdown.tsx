'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useProfileStatus } from '../hooks/useProfileStatus'
import { TalentStatus } from '../api/profileStatusApi'
import { useProfile } from '../../dashboard/hooks/useProfile'

const STATUS_LABELS: Record<
	TalentStatus,
	{ title: string; description: string; color: string }
> = {
	READY_TO_OFFERS: {
		title: 'Open to offers',
		description:
			"You're not actively looking but open to new opportunities. Visible to startups.",
		color: 'orange',
	},
	CLOSE_TO_OFFERS: {
		title: 'Closed to offers',
		description: 'Not looking for opportunities. Your profile will be hidden.',
		color: 'red',
	},
}

const OffersDropdown = () => {
	const { data: profile, isLoading } = useProfile()
	const mutation = useProfileStatus()
	const [status, setStatus] = useState<TalentStatus | null>(null)
	const [open, setOpen] = useState(false)
	const dropdownRef = useRef<HTMLDivElement>(null)

	// Update status when profile loads
	useEffect(() => {
		if (profile?.status) setStatus(profile.status)
	}, [profile])

	// Close dropdown when clicking outside
	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(e.target as Node)
			) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', handler)
		return () => document.removeEventListener('mousedown', handler)
	}, [])

	const handleSelect = useCallback(
		(selected: TalentStatus) => {
			setStatus(selected)
			setOpen(false)
			mutation.mutate(selected, {
				onError: () => {
					alert('Error updating status. Please try again.')
				},
			})
		},
		[mutation]
	)

	const getStatusIndicatorColor = () => {
		if (status === 'READY_TO_OFFERS') return 'bg-orange-400'
		if (status === 'CLOSE_TO_OFFERS') return 'bg-red-400'
		return 'bg-gray-400'
	}

	return (
		<div ref={dropdownRef} className='relative'>
			{/* Button */}
			<button
				onClick={() => !isLoading && setOpen(prev => !prev)}
				disabled={isLoading}
				className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[10px] sm:rounded-[12px] cursor-pointer transition text-white ${
					isLoading ? 'bg-gray-400' : 'bg-[#1C7229] hover:bg-[#1a5e26]'
				}`}
			>
				<span
					className={`w-2 h-2 rounded-full ${getStatusIndicatorColor()}`}
				></span>
				<span className='text-sm sm:text-base'>
					{status ? STATUS_LABELS[status].title : 'Please confirm status'}
				</span>
				<svg
					width='14'
					height='14'
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					strokeLinecap='round'
					strokeLinejoin='round'
					className={`transition-transform ${open ? 'rotate-180' : ''}`}
				>
					<polyline points='6 9 12 15 18 9' />
				</svg>
			</button>

			{/* Dropdown */}
			{open && (
				<div className='absolute right-0 mt-2 w-72 rounded-lg shadow-lg border bg-white z-50'>
					{(['READY_TO_OFFERS', 'CLOSE_TO_OFFERS'] as TalentStatus[]).map(
						(option, idx, arr) => {
							const isSelected = status === option
							return (
								<button
									key={option}
									onClick={() => handleSelect(option)}
									className={`flex items-start gap-3 p-3 w-full text-left hover:bg-gray-50 ${
										idx === 0 ? 'rounded-t-lg' : ''
									} ${idx === arr.length - 1 ? 'rounded-b-lg' : ''} ${
										isSelected
											? `bg-${
													option === 'READY_TO_OFFERS' ? 'green' : 'red'
											  }-50`
											: ''
									}`}
								>
									<div
										className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-${
											option === 'READY_TO_OFFERS' ? 'green' : 'red'
										}-100`}
									>
										<svg
											width='20'
											height='20'
											fill={option === 'READY_TO_OFFERS' ? 'green' : 'red'}
											viewBox='0 0 24 24'
										>
											<path
												d={
													option === 'READY_TO_OFFERS'
														? 'M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm-1-5l6-6-1.41-1.42L11 14.17 8.41 11.59 7 13l4 4z'
														: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13l-1.41 1.41L12 13.41 8.41 16.41 7 15l4-4-4-4 1.41-1.41L12 10.59l3.59-3.59L17 7l-4 4 4 4z'
												}
											/>
										</svg>
									</div>
									<div>
										<p className='font-semibold text-sm text-gray-800'>
											{STATUS_LABELS[option].title}
										</p>
										<p className='text-xs text-gray-600'>
											{STATUS_LABELS[option].description}
										</p>
									</div>
								</button>
							)
						}
					)}
				</div>
			)}
		</div>
	)
}

export default OffersDropdown
