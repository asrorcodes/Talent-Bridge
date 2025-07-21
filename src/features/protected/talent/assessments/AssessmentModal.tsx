import Link from 'next/link'
import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

interface AssessmentModalProps {
	isOpen: boolean
	onClose: () => void
	onStart: () => void
}

const checklistItems = [
	'Total stages: "3 Stages"',
	'Estimated time: “~2.5 hours total”',
	'You must complete each stage to unlock the next one',
]

const AssessmentModal: React.FC<AssessmentModalProps> = ({
	isOpen,
	onClose,
	onStart,
}) => {
	if (!isOpen) return null

	return (
		<div className='fixed inset-0 z-50 h-screen flex items-center justify-center bg-black bg-opacity-50'>
			<div className='bg-white rounded-3xl px-10 py-12 w-[700px] max-w-full text-center shadow-xl space-y-9'>
				<h2 className='text-[32px] font-semibold text-[#282F3D]'>
					Frontend Developer — Level 1
				</h2>

				<ul className='space-y-4'>
					{checklistItems.map((text, index) => (
						<li
							key={index}
							className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-4 py-3'
						>
							<FaCheckCircle className='text-[#07B012] text-xl' />
							<p className='text-[#282F3D] text-base font-medium text-left'>
								{text}
							</p>
						</li>
					))}
				</ul>

				<div className='flex gap-4'>
					<button
						className='w-1/2 py-3 rounded-xl bg-[#EBEFFA] text-[#282F3D] text-base font-medium'
						onClick={onClose}
					>
						Back
					</button>
					<Link
						href='/assessments/test'
						className='w-1/2 py-3 rounded-xl bg-[#07B012] text-white text-base font-medium'
						onClick={onStart}
					>
						Start Assessment
					</Link>
				</div>
			</div>
		</div>
	)
}

export default AssessmentModal
