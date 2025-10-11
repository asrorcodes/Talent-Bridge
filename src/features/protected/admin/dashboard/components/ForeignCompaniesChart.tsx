'use client'

import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	CartesianGrid,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const data = [
	{ day: 'Day 1', count: 200 },
	{ day: 'Day 2', count: 250 },
	{ day: 'Day 3', count: 220 },
	{ day: 'Day 4', count: 280 },
	{ day: 'Day 5', count: 400 },
]

export function ForeignCompaniesChart() {
	return (
		<Card className='border border-[#E2E6F5] p-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-6'>
			{/* Header */}
			<CardHeader className='p-0'>
				<div className='flex justify-between items-start'>
					<div className='flex flex-col gap-1'>
						<CardTitle className='text-slate-800 text-xl font-semibold leading-relaxed'>
							Registered Foreign Companies
						</CardTitle>
						<p className='text-slate-500 text-sm font-medium leading-normal'>
							Overview of all registered foreign companies
						</p>
					</div>
				</div>
			</CardHeader>

			{/* Chart */}
			<CardContent className='flex-1 relative overflow-hidden p-0'>
				<ResponsiveContainer width='100%' height='100%'>
					<LineChart data={data}>
						<CartesianGrid strokeDasharray='3 3' stroke='#E2E8F0' />
						<XAxis
							dataKey='day'
							tick={{ fill: '#64748B', fontSize: 12 }}
							axisLine={false}
							tickLine={false}
						/>
						<YAxis
							tick={{ fill: '#64748B', fontSize: 12 }}
							axisLine={false}
							tickLine={false}
						/>
						<Tooltip
							contentStyle={{
								backgroundColor: '#fff',
								border: '1px solid #E2E8F0',
								borderRadius: '8px',
							}}
						/>
						<Line
							type='monotone'
							dataKey='count'
							stroke='#F59E0B'
							strokeWidth={3}
							dot={{ r: 5, fill: '#F59E0B', strokeWidth: 2 }}
							activeDot={{ r: 6 }}
						/>
					</LineChart>
				</ResponsiveContainer>
			</CardContent>
		</Card>
	)
}
