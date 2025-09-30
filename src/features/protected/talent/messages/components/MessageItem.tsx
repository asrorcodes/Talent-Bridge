import React from 'react'
import Image from 'next/image'
import messageAvatar from '@/assets/icons/message-avatar.png'

interface MessageItemProps {
	id: number
	title: string
	time: string
	description: string
	isActive: boolean
	onClick: () => void
	profilePhotoUrl?: string | null
}

const MessageItem: React.FC<MessageItemProps> = ({
	id,
	title,
	time,
	description,
	isActive,
	onClick,
	profilePhotoUrl,
}) => {
	return (
		<li
			onClick={onClick}
			className={`cursor-pointer flex items-start gap-3 px-4 py-5 border-t border-[#E2E6F5] ${
				isActive ? 'bg-[#F4F6FC]' : 'bg-white'
			}`}
		>
			{profilePhotoUrl ? (
				<Image
					src={profilePhotoUrl}
					alt='User avatar'
					width={48}
					height={48}
					className='rounded-full object-cover'
				/>
			) : (
				<Image
					src={messageAvatar}
					alt='User avatar'
					width={48}
					height={48}
					className='rounded-full'
				/>
			)}
			<div className='w-full'>
				<div className='flex justify-between items-center'>
					<p className='font-semibold text-[16px] leading-[24px] tracking-[-0.01em] text-[#282F3D]'>
						{title}
					</p>
					<span className='text-[14px] text-[#697696] font-normal'>{time}</span>
				</div>
				<p className='font-normal text-[14px] leading-[20px] tracking-[-0.01em] text-[#364057] mt-1'>
					{description}
				</p>
			</div>
		</li>
	)
}

export default MessageItem
