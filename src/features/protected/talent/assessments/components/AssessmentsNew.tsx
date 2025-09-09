'use client'

import React, { useState } from 'react'
import appleLogo from '@/assets/icons/apple-logo.png'

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import AssessmentCard from './AssessmentCard'

const baseAssessment = {
	logo: appleLogo.src,
	position: 'Assessment for Frontend Developer',
	company: 'LLC "Apple"',
	location: 'Cupertino, California',
	statusBadge: 'New',
	statusBadgeRole: 'new' as const,
	stages: [
		{
			title: 'Stage 1',
			description: 'Medium • Theory Test',
			status: 'current' as const,
		},
		{
			title: 'Stage 2',
			description: 'Hard • Practical Challenge',
			status: 'upcoming' as const,
		},
		{
			title: 'Stage 3',
			description: 'Live Interview',
			status: 'upcoming' as const,
		},
	],
	type: 'Custom multi-stage',
	deadline: 'July 20, 2025',
	assignedBy: 'Apple',
	difficulty: 'Medium • Theory Test',
	buttonText: 'Start Assessment',
}

const assessments = Array.from({ length: 4 }, (_, i) => ({
	...baseAssessment,
	id: i + 1,
}))

const AssessmentsNew = () => {
	const [open, setOpen] = useState(false)

	const handleStart = () => {
		setOpen(false)
		console.log('Assessment started!')
		// navigate('/assessment/...') yoki boshqa action
	}

	return (
		<div className='w-full mt-5 space-y-5'>
			{assessments.map(item => (
				<AssessmentCard
					key={item.id}
					{...item}
					onAction={() => setOpen(true)}
				/>
			))}

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle>Start Assessment</DialogTitle>
						<DialogDescription>
							Are you sure you want to start this assessment? Once started, the
							timer may begin and you won’t be able to pause.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant='outline' onClick={() => setOpen(false)}>
							Cancel
						</Button>
						<Button onClick={handleStart}>Start</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	)
}

export default AssessmentsNew
