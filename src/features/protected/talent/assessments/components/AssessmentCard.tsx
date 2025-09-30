'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import premium from '@/assets/icons/premium.svg'
import AssessmentsModal from './AssessmentsModal'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import {
	checkAssessmentDeadline,
	getNextPendingStage,
	getAssessmentProgress,
} from '../utils/assessmentUtils'
import { Stage as ApiStage } from '../api/assessmentsApi'

type StageStatus = 'completed' | 'current' | 'upcoming'

interface Stage {
	id: string
	title: string
	score?: number | null
	difficulty?: string
	status: StageStatus
	timeLimitMinutes?: number
	startTime?: string | null
	endTime?: string | null
}

interface AssessmentCardProps {
	id: string
	logo: string
	name: string
	position: string
	company: string
	location: string
	statusBadge: string
	statusBadgeRole: 'new' | 'in-progress' | 'completed'
	stages: Stage[]
	type: string
	deadline?: string
	assignedBy: string
	difficulty: string
}

const capitalize = (str?: string) =>
	str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : ''

const getStageCircleStyle = (status: StageStatus) => {
	switch (status) {
		case 'completed':
			return 'border-2 border-green-600 text-green-600'
		case 'current':
			return 'bg-green-600 text-white'
		default:
			return 'border border-gray-300 text-gray-400'
	}
}

const InfoCard = ({
	label,
	value,
	isExpired = false,
}: {
	label: string
	value?: string
	isExpired?: boolean
}) => (
	<div
		className={`rounded-lg p-3 border-l-4 ${
			isExpired ? 'bg-red-50 border-red-500' : 'bg-green-50 border-[#32C949]'
		}`}
	>
		<p className='text-gray-500 text-xs sm:text-sm'>{label}</p>
		<p
			className={`font-medium text-sm sm:text-base ${
				isExpired ? 'text-red-600' : 'text-gray-900'
			}`}
		>
			{value ?? '—'}
		</p>
	</div>
)

const AssessmentCard: React.FC<AssessmentCardProps> = ({
	id,
	logo,
	name,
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
}) => {
	const router = useRouter()
	const [openModal, setOpenModal] = useState(false)

	const handleOpenModal = () => setOpenModal(true)
	const handleCloseModal = () => setOpenModal(false)

	const handleStartAssessment = () => {
		setOpenModal(false)
		router.push(`/talent/assessments/${id}`)
	}

	// Check if assessment deadline has passed
	const isExpired = checkAssessmentDeadline(deadline)

	// Convert UI stages to API stages format for utility functions
	const apiStages: ApiStage[] = stages.map(stage => ({
		id: stage.id,
		type: stage.title,
		score: stage.score || null,
		completed: stage.status === 'completed',
		timeLimitMinutes: stage.timeLimitMinutes,
		startTime: stage.startTime,
		endTime: stage.endTime,
		difficulty: stage.difficulty,
	}))

	// Find next pending stage
	const nextStage = getNextPendingStage(apiStages)

	// Calculate progress
	const progress = getAssessmentProgress(apiStages)

	// Calculate average score only for completed stages
	const completedStages = stages.filter(
		stage =>
			stage.status === 'completed' &&
			stage.score !== null &&
			stage.score !== undefined
	)
	const avgScore =
		completedStages.length > 0
			? completedStages.reduce((acc, s) => acc + (s.score || 0), 0) /
			  completedStages.length
			: 0

	// Format deadline
	const formatDeadline = (deadlineStr?: string) => {
		if (!deadlineStr) return undefined
		try {
			return new Date(deadlineStr).toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'short',
				day: 'numeric',
			})
		} catch {
			return deadlineStr
		}
	}

	// Get button text based on status
	const getButtonText = () => {
		if (isExpired) return 'Time Expired'
		if (statusBadgeRole === 'completed') return 'Completed'
		if (nextStage) {
			const hasCompletedStage = stages.some(
				stage => stage.status === 'completed'
			)
			return hasCompletedStage ? 'Continue' : 'Start Assessment'
		}
		return 'Start Assessment'
	}

	const isButtonDisabled = isExpired || statusBadgeRole === 'completed'

	// Count completed stages
	const completedStagesCount = stages.filter(
		stage => stage.status === 'completed'
	).length

	return (
		<div className='bg-white border rounded-xl shadow-sm px-4 sm:px-6 py-4 sm:py-5 space-y-5'>
			{/* Header */}
			<div className='relative flex flex-col sm:flex-row items-start sm:items-center gap-4'>
				<div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
					<Image
						src={logo}
						alt='Logo'
						width={50}
						height={50}
						className='rounded self-start sm:self-center'
					/>
					<div>
						<h2 className='text-base sm:text-lg font-semibold text-gray-900'>
							{name} for {position}
						</h2>
						<div className='flex items-center gap-1 mt-1 flex-wrap'>
							<p className='text-xs sm:text-sm text-gray-600'>
								{company} • {location}
							</p>
							<Image
								src={premium}
								alt='premium icon'
								width={16}
								height={16}
								className='hidden sm:inline'
							/>
						</div>
					</div>
				</div>

				{/* Badge top-right */}
				<span
					className={`absolute top-0 right-0 text-xs font-medium px-3 py-1 rounded-full
            ${
							isExpired
								? 'bg-red-500 text-white'
								: statusBadgeRole === 'new'
								? 'bg-[#5CC41D] text-white'
								: statusBadgeRole === 'in-progress'
								? 'bg-[#FAA434] text-white'
								: 'bg-gray-300 text-gray-800'
						}`}
				>
					{isExpired
						? 'Expired'
						: statusBadgeRole === 'completed'
						? 'Completed'
						: statusBadge}
				</span>
			</div>

			{/* Stages */}
			<div className='flex flex-col md:flex-row md:items-center pt-2 gap-4 md:gap-0'>
				{stages.map((stage, i) => (
					<React.Fragment key={stage.id}>
						<div className='flex items-center gap-3'>
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
									stage.status
								)}`}
							>
								{i + 1}
							</div>
							<div>
								<p className='text-xs sm:text-sm text-[#697696]'>
									Stage {i + 1}
									{stage.status === 'current' && stage.timeLimitMinutes && (
										<span className='ml-2 text-orange-500'>
											({stage.timeLimitMinutes} min)
										</span>
									)}
								</p>
								<p className='pt-1 text-sm sm:text-base font-medium text-[#282F3D]'>
									{capitalize(stage.difficulty)} • {capitalize(stage.title)}
									{stage.status === 'completed' &&
										stage.score !== null &&
										stage.score !== undefined && (
											<span className='text-green-600 ml-2'>
												{stage.score.toFixed(1)}%
											</span>
										)}
								</p>
							</div>
						</div>
						{i < stages.length - 1 && (
							<div className='hidden md:flex flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />
						)}
					</React.Fragment>
				))}
			</div>

			{/* Progress Bar */}
			{statusBadgeRole === 'in-progress' && (
				<div className='bg-gray-50 rounded-lg p-4'>
					<div className='flex justify-between text-sm text-gray-600 mb-2'>
						<span>Overall Progress</span>
						<span>{progress}%</span>
					</div>
					<div className='w-full bg-gray-200 rounded-full h-2'>
						<div
							className='bg-green-600 h-2 rounded-full transition-all duration-300'
							style={{ width: `${progress}%` }}
						></div>
					</div>
					<p className='text-xs text-gray-500 mt-2'>
						{completedStagesCount} of {stages.length} stages completed
					</p>
				</div>
			)}

			{/* Info section */}
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-2 sm:pt-4'>
				<InfoCard label='Type' value={type} />
				<InfoCard
					label='Deadline'
					value={formatDeadline(deadline)}
					isExpired={isExpired}
				/>
				<InfoCard label='Assigned by' value={assignedBy} />
				<InfoCard label='Difficulty' value={capitalize(difficulty)} />
			</div>

			{/* Actions */}
			<div className='flex justify-between items-center pt-4'>
				{statusBadgeRole === 'in-progress' && nextStage && (
					<div className='text-sm text-gray-600'>
						Next: <span className='font-medium'>{nextStage.type}</span>
					</div>
				)}

				{statusBadgeRole === 'completed' ? (
					<div className='w-16 h-16'>
						<CircularProgressbar
							value={avgScore}
							text={`${avgScore.toFixed(1)}%`}
							strokeWidth={8}
							styles={buildStyles({
								pathColor: '#07B012',
								textColor: '#07B012',
								trailColor: '#e6e6e6',
								textSize: '24px',
							})}
						/>
					</div>
				) : (
					<Button
						className={`w-full sm:w-auto ${
							isButtonDisabled
								? 'bg-gray-400 cursor-not-allowed'
								: 'bg-[#07B012] hover:bg-green-700'
						} text-white`}
						onClick={isButtonDisabled ? undefined : handleOpenModal}
						disabled={isButtonDisabled}
					>
						{getButtonText()}
					</Button>
				)}
			</div>

			{/* Modal */}
			<AssessmentsModal
				isOpen={openModal}
				onClose={handleCloseModal}
				title={`${name} — ${position}`}
				stages={stages}
				onStart={handleStartAssessment}
				nextStage={
					nextStage
						? {
								id: nextStage.id,
								title: nextStage.type,
								status: 'current' as StageStatus,
								difficulty: nextStage.difficulty,
								timeLimitMinutes: nextStage.timeLimitMinutes,
						  }
						: undefined
				}
			/>
		</div>
	)
}

export default AssessmentCard
