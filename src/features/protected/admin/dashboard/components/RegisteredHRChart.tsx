'use client'

import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const data = [
	{ day: 'Mon', hr: 120 },
	{ day: 'Tue', hr: 180 },
	{ day: 'Wed', hr: 150 },
	{ day: 'Thu', hr: 200 },
	{ day: 'Fri', hr: 170 },
	{ day: 'Sat', hr: 190 },
	{ day: 'Sun', hr: 220 },
]

export function RegisteredHRChart() {
	return (
		<Card className='border border-[#E2E6F5] p-4 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex flex-col gap-6'>
			{/* Header */}
			<CardHeader className='p-0'>
				<div className='flex justify-between items-start'>
					<div className='flex flex-col gap-1'>
						<CardTitle className='text-slate-800 text-xl font-semibold leading-normal'>
							Total Registered HR
						</CardTitle>
						<p className='text-slate-500 text-xs font-normal leading-none'>
							Latest statistics of registered HR
						</p>
					</div>
					<div className='flex items-center gap-2'>
						<div className='w-2.5 h-2.5 bg-blue-600 rounded-full' />
						<p className='text-zinc-500 text-xs font-normal leading-none'>
							Last 1 month
						</p>
					</div>
				</div>
			</CardHeader>

			{/* Chart */}
			<CardContent className='flex-1 h-72 flex items-start gap-4 p-0'>
				<div className='w-full h-full'>
					<ResponsiveContainer width='100%' height='100%'>
						<AreaChart data={data}>
							<defs>
								<linearGradient id='colorHr' x1='0' y1='0' x2='0' y2='1'>
									<stop offset='5%' stopColor='#3B82F6' stopOpacity={0.4} />
									<stop offset='95%' stopColor='#3B82F6' stopOpacity={0} />
								</linearGradient>
							</defs>
							<CartesianGrid
								strokeDasharray='3 3'
								stroke='#E2E8F0'
								vertical={false}
							/>
							<XAxis
								dataKey='day'
								axisLine={false}
								tickLine={false}
								tick={{ fill: '#64748B', fontSize: 12 }}
							/>
							<YAxis
								axisLine={false}
								tickLine={false}
								tick={{ fill: '#64748B', fontSize: 12 }}
							/>
							<Tooltip
								contentStyle={{
									backgroundColor: '#fff',
									border: '1px solid #E2E8F0',
									borderRadius: '8px',
								}}
							/>
							<Area
								type='monotone'
								dataKey='hr'
								stroke='#3B82F6'
								fillOpacity={1}
								fill='url(#colorHr)'
								strokeWidth={2}
							/>
						</AreaChart>
					</ResponsiveContainer>
				</div>
			</CardContent>
		</Card>
	)
}
