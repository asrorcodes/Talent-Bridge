'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useProfileStatus } from '../hooks/useProfileStatus'
import { TalentStatus } from '../api/profileStatusApi'
import { useProfile } from '../../dashboard/hooks/useProfile'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { HelpCircle } from 'lucide-react'

import readyToOffer from '@/assets/icons/ready-to-offer.svg'
import closeToOffer from '@/assets/icons/close-to-offer.svg'

const STATUS_LABELS: Record<
	TalentStatus | 'UNKNOWN',
	{ title: string; description: string; color: string; icon?: any }
> = {
	READY_TO_OFFERS: {
		title: 'Open to offers',
		description:
			"You're open to hearing about new opportunities. Your profile is visible to startups.",
		color: 'green',
		icon: readyToOffer,
	},
	CLOSE_TO_OFFERS: {
		title: 'Closed to offers',
		description:
			"You're not interested in new opportunities. Your profile is hidden from startups.",
		color: 'red',
		icon: closeToOffer,
	},
	UNKNOWN: {
		title: 'Please confirm status',
		description:
			'Select your current availability for offers so startups know your preference.',
		color: 'gray',
	},
}

const OffersDropdown = () => {
	const { data: profile, isLoading } = useProfile()
	const mutation = useProfileStatus()
	const [status, setStatus] = useState<TalentStatus | null>(null)
	const [open, setOpen] = useState(false)
	const dropdownRef = useRef<HTMLDivElement>(null)

	// 🔹 LocalStorage-dan statusni olish
	useEffect(() => {
		const saved = localStorage.getItem('talent_status') as TalentStatus | null
		if (saved) setStatus(saved)
	}, [])

	// 🔹 Profil kelganda statusni yangilash (lekin localStorage bor bo‘lsa ustun bo‘lmasin)
	useEffect(() => {
		if (profile?.status) {
			setStatus(profile.status)
			localStorage.setItem('talent_status', profile.status)
			setOpen(false)
		} else if (!localStorage.getItem('talent_status')) {
			setStatus(null)
			setOpen(true) // faqat hech narsa tanlanmagan bo‘lsa ochiladi
		}
	}, [profile])

	// Tashqariga bosilganda yopish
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
			localStorage.setItem('talent_status', selected)
			mutation.mutate(selected, {
				onSuccess: () => toast.success('Status updated successfully'),
				onError: () => toast.error('Error updating status. Please try again'),
			})
		},
		[mutation]
	)

	const current =
		status === 'READY_TO_OFFERS'
			? STATUS_LABELS.READY_TO_OFFERS
			: status === 'CLOSE_TO_OFFERS'
			? STATUS_LABELS.CLOSE_TO_OFFERS
			: STATUS_LABELS.UNKNOWN

	return (
		<div ref={dropdownRef} className='relative'>
			{/* Tugma */}
			<button
				onClick={() => !isLoading && setOpen(prev => !prev)}
				disabled={isLoading}
				className={`flex items-center justify-between gap-2 w-18 sm:w-56 px-3 sm:px-4 py-2 sm:py-[10px] rounded-[10px] sm:rounded-[12px] cursor-pointer transition text-white bg-[#1C7229] hover:bg-[#1a5e26]`}
			>
				<span className='flex items-center gap-2'>
					{current.icon ? (
						<Image
							src={current.icon}
							alt='status icon'
							width={20}
							height={20}
						/>
					) : (
						<HelpCircle size={20} strokeWidth={2} />
					)}

					<span className='hidden sm:block text-sm sm:text-base truncate'>
						{current.title}
					</span>
				</span>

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
			</button>

			{open && (
				<div className='absolute right-0 mt-2 w-64 sm:w-72 rounded-lg shadow-lg border bg-white z-50 p-2 flex flex-col gap-2'>
					{(['READY_TO_OFFERS', 'CLOSE_TO_OFFERS'] as TalentStatus[]).map(
						option => {
							const info = STATUS_LABELS[option]
							const isSelected = status === option
							return (
								<button
									key={option}
									onClick={() => handleSelect(option)}
									className={`flex items-start gap-2 px-3 py-2 w-full text-left hover:bg-gray-50 rounded-lg border border-[#E2E6F5] ${
										isSelected ? `bg-${info.color}-50` : ''
									}`}
								>
									<div className='flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full'>
										<Image
											src={info.icon}
											alt='status icon'
											width={20}
											height={20}
										/>
									</div>
									<div>
										<p className='font-semibold text-sm text-gray-800'>
											{info.title}
										</p>
										<p className='text-xs text-gray-600'>{info.description}</p>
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
