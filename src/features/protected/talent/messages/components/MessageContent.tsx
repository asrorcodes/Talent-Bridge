import React from 'react'
import Image from 'next/image'
import messageUserProfileImage from '@/assets/icons/message-user-profile-image.svg'

const MessageContent = () => {
	return (
		<div className='flex items-start gap-3 px-4 mt-24'>
			<div className='w-7 h-7'>
				<Image
					src={messageUserProfileImage}
					alt='User profile'
					width={28}
					height={28}
					className='rounded-full object-cover'
				/>
			</div>

			<div>
				<p className='text-sm text-gray-500 mb-1'>May 13, 2025</p>

				<div className='flex items-end gap-2'>
					<div className='bg-[#F4F6FC] rounded-lg px-3 py-2 max-w-md w-full mt-1'>
						<p className='text-[#07B012] font-semibold'>Adam</p>

						<div className='mt-2 space-y-2 text-sm text-gray-700'>
							<p className='font-bold'>Rejection</p>
							<p className='font-semibold'>Hello Durdona Qobil Qizi!</p>
							<p>
								Thank you very much for your interest in the vacancy!
								Unfortunately, we are not ready to invite you to the next stage
								at this time.
							</p>
							<p>
								We appreciate your attention and would be happy to receive your
								applications for other positions.
							</p>
							<p className='mt-4 font-semibold'>Adam Johnson</p>
						</div>
					</div>

					<p className='text-sm text-gray-500 mt-1 whitespace-nowrap'>
						3:15 PM
					</p>
				</div>
			</div>
		</div>
	)
}

export default MessageContent
