'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import assessmentItemIcon from '@/assets/icons/assesment-item-icon.png'

const assessments = [
	{ short: 'DS', title: 'Data Science' },
	{ short: 'DE', title: 'Data Engineering' },
	{ short: 'PT', title: 'Python' },
	{ short: 'ML', title: 'Machine Learning' },
]

const AssessmentsTab = () => {
	return (
		<div className='space-y-4'>
			{/* Heading */}
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>Assessments</h3>
				<p className='text-sm text-[#697696]'>
					View the assessments Akbarali has successfully passed.
				</p>
			</div>

			{/* Assessment Items */}
			<div className='grid grid-cols-1 gap-4'>
				{assessments.map(({ short, title }) => (
					<Card
						key={short}
						className='flex justify-between items-center px-4 py-3 rounded-[12px] border border-[#E2E6F5] hover:shadow-sm transition-all'
					>
						<CardContent className='flex items-center gap-3 p-0'>
							<Image
								src={assessmentItemIcon}
								alt={`${title} icon`}
								width={50}
								height={50}
								className='object-contain'
							/>
							<div>
								<p className='text-sm text-[#07B012] font-bold'>{short}</p>
								<p className='font-semibold text-base text-[#282F3D]'>
									{title}
								</p>
							</div>
						</CardContent>

						<Button
							asChild
							variant='link'
							className='text-sm text-green-600 font-medium hover:underline focus-visible:outline focus-visible:ring-2 focus-visible:ring-green-500 rounded'
						>
							<Link href='#'>See Assessment</Link>
						</Button>
					</Card>
				))}
			</div>
		</div>
	)
}

export default AssessmentsTab
