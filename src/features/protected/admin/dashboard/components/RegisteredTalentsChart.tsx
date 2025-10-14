'use client'

import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const data = [
	{ day: 'Mon', talents: 44000 },
	{ day: 'Tue', talents: 48000 },
	{ day: 'Wed', talents: 52000 },
	{ day: 'Thu', talents: 48000 },
	{ day: 'Fri', talents: 40000 },
	{ day: 'Sat', talents: 56000 },
	{ day: 'Sun', talents: 44000 },
]

export function RegisteredTalentsChart() {
	return (
		<Card className='border border-[#E2E6F5]  p-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-6'>
			<CardHeader className='flex flex-row justify-between items-start p-0'>
				<div className='flex flex-col gap-1'>
					<CardTitle className='text-slate-800 text-xl font-semibold'>
						Total Registered Talents
					</CardTitle>
					<p className='text-slate-500 text-sm font-medium'>
						Latest statistics of registered talents
					</p>
				</div>

				{/* Filter placeholder (Daily) */}
				<div className='px-2 py-1 opacity-0 bg-background-background-tertiary rounded-lg border border-slate-200 flex justify-center items-center gap-1.5'>
					<p className='text-xs font-semibold text-slate-600'>Daily</p>
				</div>
			</CardHeader>

			<CardContent className='h-64 p-0'>
				<ResponsiveContainer width='100%' height='100%'>
					<BarChart data={data} barSize={36}>
						<CartesianGrid
							strokeDasharray='3 3'
							stroke='#E5E7EB'
							vertical={false}
						/>
						<XAxis
							dataKey='day'
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#6B7280', fontSize: 10 }}
						/>
						<YAxis
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#6B7280', fontSize: 10 }}
							// tickFormatter={v => `${v / 1000}k`}
						/>
						<Tooltip
							cursor={{ fill: 'rgba(34,197,94,0.1)' }}
							formatter={(value: number) => [
								`${value.toLocaleString()} talents`,
							]}
						/>
						<Bar dataKey='talents' fill='#22C55E' radius={[8, 8, 0, 0]} />
					</BarChart>
				</ResponsiveContainer>
			</CardContent>
		</Card>
	)
}
