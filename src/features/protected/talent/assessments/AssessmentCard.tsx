import React from 'react'
import Image from 'next/image'
import premium from '@/assets/icons/premium.svg'

type StageStatus = 'completed' | 'current' | 'upcoming'

interface Stage {
	title: string
	description: string
	status: StageStatus
}

interface ButtonAction {
	text: string
	onClick: () => void
	className?: string
}

interface AssessmentCardProps {
	logo: string
	position: string
	company: string
	location: string
	statusBadge: string
	statusBadgeRole: 'new' | 'inprogress' | 'completed' | 'practice'
	stages: Stage[]
	type: string
	deadline: string
	assignedBy: string
	difficulty: string
	buttonText?: string
	onAction?: () => void
	buttonActions?: ButtonAction[]
}

const getStageCircleStyle = (status: StageStatus) => {
	switch (status) {
		case 'completed':
			return 'border-2 border-green-600 text-green-600'
		case 'current':
			return 'bg-green-600 text-white'
		case 'upcoming':
			return 'border border-gray-300 text-gray-400'
	}
}

// Component to display individual info item
const InfoCard = ({ label, value }: { label: string; value: string }) => (
	<div className='bg-green-50 rounded-lg p-3 border-l-4 border-[#32C949]'>
		<p className='text-gray-500'>{label}</p>
		<p className='text-gray-900 font-medium'>{value}</p>
	</div>
)

const AssessmentCard: React.FC<AssessmentCardProps> = ({
	logo,
	position,
	company,
	location,
	statusBadge,
	statusBadgeRole,
	stages,
	type,
	deadline,
	assignedBy,
	difficulty,
	buttonText,
	onAction,
	buttonActions,
}) => {
	return (
		<div className='bg-white border rounded-xl shadow-sm px-6 py-5 w-full space-y-5 relative'>
			{/* Header with logo, title, company info and badge */}
			<div className='flex justify-between items-center'>
				<div className='flex gap-4'>
					<Image
						src={logo}
						alt='Logo'
						width={50}
						height={50}
						className='rounded'
						style={{ height: 'auto' }}
					/>

					<div>
						<h2 className='text-lg font-semibold text-gray-900'>{position}</h2>
						<div className='flex items-center gap-1 mt-1'>
							<p className='text-sm text-gray-600'>
								{company} • {location}
							</p>
							<Image src={premium} alt='premium icon' />
						</div>
					</div>
				</div>

				{/* Badge or Progress Ring */}
				{statusBadgeRole === 'new' && (
					<span className='text-xs font-medium bg-[#5CC41D] text-white px-3 py-1 rounded-full'>
						{statusBadge}
					</span>
				)}
				{statusBadgeRole === 'inprogress' && (
					<span className='text-xs font-medium bg-[#FAA434] text-white px-3 py-1 rounded-full'>
						{statusBadge}
					</span>
				)}
				{statusBadgeRole === 'practice' && (
					<div className='w-12 h-12 relative'>
						<svg className='w-full h-full rotate-[90deg]'>
							<circle
								cx='24'
								cy='24'
								r='20'
								fill='none'
								stroke='#F2F4F7'
								strokeWidth='6'
							/>
							<circle
								cx='24'
								cy='24'
								r='20'
								fill='none'
								stroke='#FCD53F'
								strokeWidth='6'
								strokeDasharray='125.6'
								strokeDashoffset='37.7'
							/>
						</svg>
						<div className='absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#282F3D]'>
							{statusBadge}
						</div>
					</div>
				)}
				{statusBadgeRole === 'completed' && (
					<div className='w-12 h-12 relative'>
						<svg className='w-full h-full rotate-[90deg]'>
							<circle
								cx='24'
								cy='24'
								r='20'
								fill='none'
								stroke='#F2F4F7'
								strokeWidth='6'
							/>
							<circle
								cx='24'
								cy='24'
								r='20'
								fill='none'
								stroke='#FCD53F'
								strokeWidth='6'
								strokeDasharray='125.6'
								strokeDashoffset='37.7'
							/>
						</svg>
						<div className='absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#282F3D]'>
							{statusBadge}
						</div>
					</div>
				)}
			</div>

			{/* Stages progress */}
			<div className='flex items-center pt-2'>
				{stages.map((stage, i) => (
					<React.Fragment key={i}>
						{/* Stage Block */}
						<div className='flex items-center gap-3'>
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
									stage.status
								)}`}
							>
								{i + 1}
							</div>
							<div>
								<p className='text-sm text-[#697696]'>{stage.title}</p>
								<p className='pt-1 text-base font-medium text-[#282F3D]'>
									{stage.description}
								</p>
							</div>
						</div>

						{/* Dashed Line Between Stages */}
						{i < stages.length - 1 && (
							<div className='flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />
						)}
					</React.Fragment>
				))}
			</div>

			{/* Info section for non-practice mode */}
			{statusBadgeRole !== 'practice' && (
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-sm'>
					<InfoCard label='Type' value={type} />
					<InfoCard label='Deadline' value={deadline} />
					<InfoCard label='Assigned by' value={assignedBy} />
					<InfoCard label='Difficulty' value={difficulty} />
				</div>
			)}

			{/* Action buttons */}
			<div className='flex justify-end pt-4 gap-3 flex-wrap'>
				{statusBadgeRole === 'practice' ? (
					<>
						<button
							onClick={() => alert('Retrying...')}
							className='bg-[#F5F6FA] text-[#282F3D] hover:bg-[#e3e4e9] px-5 py-2 rounded-md font-semibold text-sm transition'
						>
							Try Again
						</button>
						<button
							onClick={() => alert('Starting practice...')}
							className='bg-[#07B012] hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold text-sm transition'
						>
							Start Practice
						</button>
					</>
				) : statusBadgeRole === 'completed' ? (
					<>
						<button
							onClick={() => alert('Downloading report...')}
							className='font-semibold text-[14px] leading-[20px] tracking-[0%] text-center align-middle text-[#5CC41D] transition px-4 py-[10px]'
						>
							Download Report
						</button>
						<button
							onClick={() => alert('Viewing result...')}
							className='bg-[#07B012] hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold text-sm transition'
						>
							View Result
						</button>
					</>
				) : statusBadgeRole === 'inprogress' ? (
					<button
						onClick={onAction}
						className='bg-[#07B012] hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold text-sm transition'
					>
						Continue
					</button>
				) : (
					<button
						onClick={onAction}
						className='bg-[#07B012] hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold text-sm transition'
					>
						Start Assessment
					</button>
				)}
			</div>
		</div>
	)
}

export default AssessmentCard
