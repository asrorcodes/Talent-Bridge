'use client'

import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	CartesianGrid,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const data = [
	{ month: 'Jan', jobs: 9 },
	{ month: 'Feb', jobs: 6 },
	{ month: 'Mar', jobs: 3 },
	{ month: 'Apr', jobs: 1 },
	{ month: 'May', jobs: 6 },
	{ month: 'Jun', jobs: 2 },
	{ month: 'Jul', jobs: 9 },
	{ month: 'Aug', jobs: 4 },
	{ month: 'Sep', jobs: 5 },
	{ month: 'Oct', jobs: 3 },
	{ month: 'Nov', jobs: 4 },
	{ month: 'Dec', jobs: 7 },
]

export function CreatedJobsChart() {
	return (
		<Card className='w-full border border-[#E2E6F5] p-5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-8'>
			{/* Header */}
			<CardHeader className='flex flex-row justify-between items-start p-0'>
				<div className='flex flex-col gap-1'>
					<CardTitle className='text-slate-800 text-xl font-semibold leading-normal'>
						Total Created Jobs
					</CardTitle>
					<p className='text-slate-500 text-sm font-medium leading-tight'>
						All job postings created
					</p>
				</div>

				{/* Filter (hidden) */}
				<div className='px-2 py-1 opacity-0 bg-gray-50 rounded-lg border border-slate-200 flex justify-center items-center gap-1.5'>
					<p className='text-xs font-semibold text-slate-600'>Daily</p>
				</div>
			</CardHeader>

			{/* Chart */}
			<CardContent className='h-96 p-0'>
				<ResponsiveContainer width='100%' height='100%'>
					<BarChart data={data} barSize={32}>
						<CartesianGrid
							strokeDasharray='3 3'
							stroke='#D1D5DB'
							vertical={false}
						/>
						<XAxis
							dataKey='month'
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#6B7280', fontSize: 12 }}
							tickMargin={10}
						/>
						<YAxis
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#374151', fontSize: 12 }}
							// tickFormatter={v => `${v}h`}
						/>
						<Tooltip
							cursor={{ fill: 'rgba(79,70,229,0.1)' }}
							formatter={(value: number) => [`${value} jobs`, 'Jobs']}
						/>
						<Bar
							dataKey='jobs'
							radius={[50, 50, 0, 0]}
							fill='#3B82F6'
							activeBar={{ fill: '#2563EB' }}
						/>
					</BarChart>
				</ResponsiveContainer>
			</CardContent>
		</Card>
	)
}
