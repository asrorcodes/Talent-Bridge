'use client'

import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { FaCheckCircle } from 'react-icons/fa'
import { format } from 'date-fns'
import { useStartAssessment } from '../hooks/useAssessments'

interface Stage {
	id: number
	type: string
	difficulty: string
	timeLimitMinutes: number
	completed: boolean | null
}

interface AssessmentModalProps {
	open: boolean
	setOpen: (open: boolean) => void
	assessment: {
		id: number
		name: string
		jobTitle: string
		deadline?: string
		stages: Stage[]
		totalScore?: number | null
	}
	tab: 'new' | 'inprogress' | 'completed'
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({
	open,
	setOpen,
	assessment,
	tab,
}) => {
	const totalStages = assessment.stages?.length || 0
	const completedStages =
		assessment.stages?.filter(s => s.completed === true)?.length || 0
	const estimatedTime =
		assessment.stages?.reduce((sum, s) => sum + (s.timeLimitMinutes || 0), 0) ||
		0
	const progressPercent =
		totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0

	//  Deadline tekshirish
	const isDeadlinePassed = !!(
		assessment.deadline && new Date(assessment.deadline) < new Date()
	)

	//  Formatlangan deadline (agar mavjud bo‘lsa)
	const formattedDeadline = assessment.deadline
		? format(new Date(assessment.deadline), 'dd MMM yyyy, HH:mm')
		: '—'

	// hooks
	const { mutate: startAssessment } = useStartAssessment()

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent
				className={cn(
					'w-[90%] sm:w-[600px] md:w-[717px] max-w-full p-6 sm:p-8 md:p-11 rounded-3xl bg-white'
				)}
			>
				{/* Header */}
				<DialogHeader>
					<DialogTitle className='text-start text-2xl sm:text-3xl font-semibold text-slate-800 break-words'>
						{assessment.jobTitle} — {assessment.name}
					</DialogTitle>
				</DialogHeader>

				<div className='flex flex-col justify-start items-center gap-8 mt-6'>
					{/* Info Cards */}
					<div className='flex flex-col justify-start items-start gap-3 w-full'>
						{[
							{
								label: `Total stages: ${totalStages}`,
							},
							{
								label: `Completed stages: ${completedStages} (${progressPercent}%)`,
							},
							{
								label: `Estimated time: ~${estimatedTime} min total`,
							},
							{
								label: `Deadline: ${formattedDeadline}`,
							},
							{
								label: 'You must complete each stage to unlock the next one.',
							},
						].map((item, i) => (
							<Card
								key={i}
								className={cn(
									'w-full px-3 py-2 sm:px-4 sm:py-3 bg-violet-50 border border-slate-200 rounded-xl shadow-sm flex items-start sm:items-center gap-2 sm:gap-3'
								)}
							>
								<FaCheckCircle className='text-green-600 text-lg flex-shrink-0 mt-[2px]' />
								<p className='text-slate-800 text-sm sm:text-base font-medium leading-tight'>
									{item.label}
								</p>
							</Card>
						))}

						{/* Deadline expired holati */}
						{isDeadlinePassed && (
							<p className='text-red-600 font-medium text-sm sm:text-base mt-2'>
								⚠️ The deadline has expired — you can no longer start this
								assessment.
							</p>
						)}
					</div>

					{/* Buttons */}
					<div className='w-full flex flex-col sm:flex-row justify-center items-stretch gap-3'>
						<Button
							variant='outline'
							className='flex-1 h-11 sm:h-12 bg-indigo-50 text-slate-800 text-sm sm:text-base font-medium rounded-xl shadow-sm hover:bg-indigo-100'
							onClick={() => setOpen(false)}
						>
							Back
						</Button>

						<Button
							disabled={isDeadlinePassed}
							className={cn(
								'flex-1 h-11 sm:h-12 text-sm sm:text-base font-medium rounded-xl shadow-sm transition',
								isDeadlinePassed
									? 'bg-gray-300 text-gray-600 cursor-not-allowed'
									: 'bg-green-600 text-white hover:bg-green-700'
							)}
							onClick={() => {
								if (isDeadlinePassed) return
								setOpen(false)
								startAssessment(assessment.id)
							}}
						>
							{isDeadlinePassed
								? 'Deadline Expired'
								: tab === 'new'
								? 'Start Assessment'
								: 'Continue Assessment'}
						</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}
