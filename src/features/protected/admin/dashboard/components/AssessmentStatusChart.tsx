'use client'

import { PieChart, Pie, Cell } from 'recharts'
import { Card } from '@/components/ui/card'

const data = [
	{ name: 'Completed', value: 70, color: '#16A34A' }, // green-600
	{ name: 'In Progress', value: 25, color: '#F59E0B' }, // amber-500
	{ name: 'Pending', value: 5, color: '#DC2626' }, // red-600
]

export function AssessmentStatusChart() {
	return (
		<Card className='border border-[#E2E6F5] px-6 py-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col justify-start items-start gap-6'>
			{/* Header */}
			<div className='flex flex-col justify-start items-start gap-1'>
				<h3 className='text-slate-800 text-xl font-semibold leading-relaxed'>
					Assessment Completion Status
				</h3>
				<p className='text-slate-500 text-sm font-medium leading-tight'>
					Current assessment completion rates
				</p>
			</div>

			{/* Chart */}
			<div className='flex flex-col justify-center items-center gap-7 w-full'>
				<div className='relative w-52 h-52'>
					<PieChart width={208} height={208}>
						<Pie
							data={data}
							cx='50%'
							cy='50%'
							innerRadius={60}
							outerRadius={80}
							dataKey='value'
							stroke='none'
						>
							{data.map((entry, i) => (
								<Cell key={i} fill={`${entry.color}80`} />
							))}
						</Pie>
					</PieChart>

					{/* Markazdagi doira */}
					<div className='absolute inset-0 flex items-center justify-center'>
						<div className='w-24 h-24 rounded-full border border-slate-200'></div>
					</div>
				</div>

				{/* Legend */}
				<div className='flex flex-col justify-start items-start gap-3 w-full'>
					<div className='flex justify-start items-center gap-4'>
						<div className='flex items-center gap-2'>
							<div className='w-3 h-3 rounded-full bg-green-600/50'></div>
							<p className='text-slate-800 text-sm font-normal'>
								Completed: <span className='text-slate-600'>70%</span>
							</p>
						</div>
						<div className='flex items-center gap-2'>
							<div className='w-3 h-3 rounded-full bg-amber-500/50'></div>
							<p className='text-slate-800 text-sm font-normal'>
								In Progress: <span className='text-slate-600'>25%</span>
							</p>
						</div>
					</div>
					<div className='flex items-center gap-2'>
						<div className='w-3 h-3 rounded-full bg-red-600/40'></div>
						<p className='text-slate-800 text-sm font-normal'>
							Pending: <span className='text-slate-600'>5%</span>
						</p>
					</div>
				</div>
			</div>
		</Card>
	)
}
