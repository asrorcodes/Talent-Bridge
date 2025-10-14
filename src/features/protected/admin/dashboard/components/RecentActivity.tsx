'use client'

import { Card } from '@/components/ui/card'
import { CheckCircle, AlertCircle } from 'lucide-react'

export function RecentActivity() {
	const activities = [
		{
			title: 'New talent registered: Sarah Johnson',
			time: '2 minutes ago',
			color: 'bg-green-600',
			icon: <CheckCircle className='w-4 h-4 text-green-600' />,
		},
		{
			title: 'Assessment completed: React Developer Test',
			time: '15 minutes ago',
			color: 'bg-green-600',
			icon: <CheckCircle className='w-4 h-4 text-green-600' />,
		},
		{
			title: 'Company approval pending: InnovateLab',
			time: '1 hour ago',
			color: 'bg-orange-400',
			icon: <AlertCircle className='w-4 h-4 text-orange-400' />,
		},
		{
			title: 'New content published: Interview Tips',
			time: '3 hours ago',
			color: 'bg-green-600',
			icon: <CheckCircle className='w-4 h-4 text-green-600' />,
		},
	]

	return (
		<Card className='border border-[#E2E6F5] px-5 py-4 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden'>
			{/* Header */}
			<div className='self-stretch inline-flex justify-start items-center gap-40'>
				<div className='inline-flex flex-col justify-center items-start gap-1'>
					<div className='justify-start text-slate-800 text-xl font-semibold leading-tight'>
						Recent Activity
					</div>
					<div className='inline-flex justify-start items-start gap-2'>
						<div className='justify-start text-slate-500 text-xs font-normal leading-none'>
							Latest platform updates
						</div>
					</div>
				</div>
				<div className='w-24 h-4' />
			</div>

			{/* Activity List */}
			<div className='self-stretch flex flex-col justify-start items-start gap-3'>
				{activities.map((act, i) => (
					<div key={i} className='inline-flex justify-start items-start gap-2'>
						<div className='w-5 h-5 flex justify-center items-center'>
							{/* Icon */}
							{act.icon || <div className={`w-4 h-4 rounded ${act.color}`} />}
						</div>
						<div className='inline-flex flex-col justify-start items-start gap-0.5'>
							<div className='text-slate-800 text-base font-medium leading-tight'>
								{act.title}
							</div>
							<div className='text-slate-500 text-sm font-normal leading-none'>
								{act.time}
							</div>
						</div>
					</div>
				))}
			</div>
		</Card>
	)
}
