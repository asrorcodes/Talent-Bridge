import React from 'react'
import Image from 'next/image'
import messageAvatar from '@/assets/icons/message-avatar.png'

const ChatHeader = () => {
	return (
		<div className='flex items-center gap-3 py-4 px-4 border-b border-[#E2E6F5]'>
			<Image
				src={messageAvatar}
				alt='User avatar'
				width={40}
				height={40}
				className='rounded-full cursor-pointer'
			/>
			<h2 className='font-semibold text-[18px] leading-[24px] tracking-[-0.02em] text-[#282F3D]'>
				Apple LLC
			</h2>
		</div>
	)
}

export default ChatHeader
