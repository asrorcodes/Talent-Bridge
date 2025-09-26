'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'

const questions = [
	{
		id: 1,
		type: 'multiple-choice',
		question:
			'HTML: Which tag is used to define the page title shown in the browser tab?',
		options: ['<paragraph>', '<title>', '<head>', '<header>'],
	},
	{
		id: 2,
		type: 'coding',
		question:
			'Implement a function that returns the number of vowels in a given string.',
	},
]

const AssessmentQuizPage: React.FC = () => {
	const { id } = useParams()
	const [current, setCurrent] = useState(0)
	const [selected, setSelected] = useState<number | null>(null)
	const [code, setCode] = useState('')

	const currentQ = questions[current]

	const handleNext = () => {
		if (current < questions.length - 1) {
			setCurrent(prev => prev + 1)
			setSelected(null)
			setCode('')
		} else {
			alert('Assessment Finished!')
		}
	}

	const handlePrev = () => {
		if (current > 0) setCurrent(prev => prev - 1)
	}

	return (
		<div className='max-w-3xl mx-auto py-8 px-4 space-y-6'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<h1 className='text-xl font-semibold'>
					Frontend Developer — Stage {current + 1}
				</h1>
				<div className='font-medium text-gray-700'>⏳ 25:49</div>
			</div>

			{/* Question */}
			<div className='bg-white rounded-xl shadow p-6 space-y-4'>
				<p className='text-sm text-gray-500'>
					Question {current + 1}/{questions.length}
				</p>
				<h2 className='text-lg font-medium'>{currentQ.question}</h2>

				{/* Render by type */}
				{currentQ.type === 'multiple-choice' ? (
					<div className='space-y-3'>
						{currentQ.options?.map((opt, idx) => (
							<label
								key={idx}
								className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer 
                  ${
										selected === idx
											? 'border-green-500 bg-green-50'
											: 'border-gray-200'
									}`}
							>
								<input
									type='radio'
									checked={selected === idx}
									onChange={() => setSelected(idx)}
								/>
								{opt}
							</label>
						))}
					</div>
				) : (
					<textarea
						value={code}
						onChange={e => setCode(e.target.value)}
						placeholder='Your Code...'
						rows={8}
						className='w-full border rounded-lg p-3 font-mono focus:outline-green-500'
					/>
				)}

				{/* Actions */}
				<div className='flex justify-between pt-4'>
					<Button
						variant='outline'
						disabled={current === 0}
						onClick={handlePrev}
					>
						Previous question
					</Button>
					<Button
						className='bg-green-600 hover:bg-green-700 text-white'
						onClick={handleNext}
					>
						{current === questions.length - 1
							? 'Complete testing'
							: 'Next question'}
					</Button>
				</div>
			</div>
		</div>
	)
}

export default AssessmentQuizPage
