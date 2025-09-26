'use client'

import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

interface AssessmentModalProps {
	isOpen: boolean
	onClose: () => void
	title: string
	stages: { id: string; title: string; difficulty?: string }[]
	onStart: () => void
}

const AssessmentsModal: React.FC<AssessmentModalProps> = ({
	isOpen,
	onClose,
	title,
	stages,
	onStart,
}) => {
	if (!isOpen) return null

	return (
		<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6'>
			<div
				className='
          bg-white rounded-2xl sm:rounded-3xl 
          px-5 py-6 sm:px-8 sm:py-10 
          w-full max-w-md sm:max-w-lg md:max-w-2xl 
          text-center shadow-xl space-y-6 sm:space-y-8
        '
			>
				<h2 className='text-xl sm:text-2xl font-semibold text-[#282F3D]'>
					{title}
				</h2>

				<ul className='space-y-3 sm:space-y-4 text-left'>
					<li className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-3 py-2 sm:px-4 sm:py-3'>
						<FaCheckCircle className='text-[#07B012] text-lg sm:text-xl' />
						<span className='text-[#282F3D] text-sm sm:text-base font-medium'>
							Total stages: {stages.length}
						</span>
					</li>
					<li className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-3 py-2 sm:px-4 sm:py-3'>
						<FaCheckCircle className='text-[#07B012] text-lg sm:text-xl' />
						<span className='text-[#282F3D] text-sm sm:text-base font-medium'>
							You must complete each stage to unlock the next one
						</span>
					</li>
				</ul>

				<div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
					<button
						className='w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl bg-[#EBEFFA] text-[#282F3D] text-sm sm:text-base font-medium'
						onClick={onClose}
					>
						Back
					</button>
					<button
						className='w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl bg-[#07B012] text-white text-sm sm:text-base font-medium'
						onClick={onStart}
					>
						Start Assessment
					</button>
				</div>
			</div>
		</div>
	)
}

export default AssessmentsModal
