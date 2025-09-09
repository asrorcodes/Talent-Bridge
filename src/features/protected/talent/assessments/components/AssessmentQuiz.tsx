import React from 'react'
import { FiClock } from 'react-icons/fi'

const AssessmentQuiz = () => {
	return (
		<div className='fixed inset-0 w-full px-[80px] py-[40px] flex flex-col gap-[32px] bg-white'>
			{/* Stages progress */}
			<div className='flex items-center justify-between pt-2 gap-[24px]'>
				{/* Stage 1 */}
				<div className='flex items-center gap-3'>
					{/* Green circle with number */}
					<div className='w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold border-2 border-[#07B012] text-[#07B012]'>
						1
					</div>
					{/* Texts */}
					<div>
						<p className='text-sm text-[#697696]'>Stage 1</p>
						<p className='pt-1 text-base font-medium text-[#282F3D]'>
							Medium • Theory Test
						</p>
					</div>
				</div>

				{/* Dashed line */}
				<div className='w-[80px] h-0 border-t-2 border-dashed border-[#E2E6F5]' />

				{/* Stage 2 */}
				<div className='flex items-center gap-3'>
					{/* Gray circle with number */}
					<div className='w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold border-2 border-[#E2E6F5] text-[#697696]'>
						2
					</div>
					{/* Texts */}
					<div>
						<p className='text-sm text-[#697696]'>Stage 2</p>
						<p className='pt-1 text-base font-medium text-[#282F3D]'>
							Hard • Practical Challenge
						</p>
					</div>
				</div>
			</div>

			{/* Assessment title box */}
			<div className='w-full bg-[#F7F8FD] px-[24px] py-[20px] rounded-[16px] flex justify-between items-center'>
				<div className='flex flex-col gap-1'>
					<p className='text-[#282F3D] font-semibold text-[16px] leading-[100%]'>
						Frontend Developer — Level 1
					</p>
					<span className='text-[#697696] text-[14px] font-medium leading-[100%]'>
						Medium • Theory Test
					</span>
				</div>

				<div className='flex items-center gap-2 text-[#282F3D] font-medium text-[14px]'>
					<FiClock className='text-[20px]' />
					<span>25:49</span>
				</div>
			</div>

			{/* Progress bar */}
			<div className='w-full flex gap-[6px]'>
				{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
					<div
						key={i}
						className={`h-[6px] rounded-full flex-1 ${
							i < 3 ? 'bg-[#07B012]' : i === 3 ? 'bg-[#282F3D]' : 'bg-[#E2E6F5]'
						}`}
					/>
				))}
			</div>

			{/* Question */}
			<div className='flex flex-col gap-[32px]'>
				<div className='flex flex-col gap-[8px]'>
					<p className='text-[#364057] text-[12px] font-medium leading-[100%]'>
						Question 1/10
					</p>
					<h3 className='text-[#282F3D] text-[16px] font-semibold leading-[150%]'>
						1. HTML: Which tag is used to define the page title shown in the
						browser tab?
					</h3>
				</div>

				{/* Options */}
				<div className='flex flex-col gap-[12px]'>
					{['<paragraph>', '<title>', '<head>', '<header>'].map(
						(option, idx) => (
							<label
								key={idx}
								className='flex items-center gap-3 border border-[#E2E6F5] px-[16px] py-[14px] rounded-[12px] cursor-pointer bg-[#F4F6FC]'
							>
								<input
									type='radio'
									name='question1'
									className='accent-[#07B012] w-[16px] h-[16px]'
								/>
								<span className='text-[#282F3D] text-[14px] font-medium'>
									{option}
								</span>
							</label>
						)
					)}
				</div>
			</div>

			{/* Buttons */}
			<div className='flex gap-[12px] w-full'>
				<button className='w-1/2 py-[14px] bg-[#07B012] text-white text-[14px] font-medium rounded-[12px]'>
					Next question
				</button>
				<button className='w-1/2 py-[14px] bg-[#EBEFFA] text-[#364057] text-[14px] font-medium rounded-[12px]'>
					Previous question
				</button>
			</div>
		</div>
	)
}

export default AssessmentQuiz
