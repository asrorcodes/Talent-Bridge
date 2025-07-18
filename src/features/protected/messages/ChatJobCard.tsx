import React from 'react'
import Image from 'next/image'
import messageGotoArrowIcon from '@/assets/icons/message-goto-arrow-icon.svg'

const ChatJobCard = () => {
	return (
		<div className='py-3 px-4'>
			<div className='flex justify-between items-center py-2 px-3 bg-[#F4F6FC] rounded-xl'>
				<div>
					<h3 className='font-medium text-[14px] leading-[22px] tracking-[-0.01em] text-[#282F3D]'>
						Mobile UI/UX Designer (Figma)
					</h3>
					<p className='font-normal text-[12px] leading-[16px] tracking-[-0.01em] text-[#697696] mt-[2px]'>
						Job Vacancy
					</p>
				</div>
				<div className='flex items-center gap-2 py-2 px-4 cursor-pointer'>
					<h3 className='font-medium text-[12px] leading-[16px] tracking-[-0.01em] text-[#07B012]'>
						Go to
					</h3>
					<Image
						src={messageGotoArrowIcon}
						alt='Go to arrow icon'
						width={20}
						height={20}
					/>
				</div>
			</div>
		</div>
	)
}

export default ChatJobCard
