import {
	ArrowUp,
	ArrowDown,
	Users,
	Building2,
	Briefcase,
	BarChart3,
} from 'lucide-react'
import React from 'react'

interface StatCardProps {
	title: string
	value: string
	change: string
	trend?: 'up' | 'down'
	color?: 'green' | 'red' | 'yellow' | 'violet' | 'blue'
	icon?: React.ReactNode
}

export const StatCard = ({
	title,
	value,
	change,
	trend = 'up',
	color = 'green',
	icon,
}: StatCardProps) => {
	const colors = {
		green: {
			bg: 'bg-green-50',
			text: 'text-green-600',
			border: 'border-green-600',
		},
		red: {
			bg: 'bg-red-50',
			text: 'text-red-600',
			border: 'border-red-600',
		},
		yellow: {
			bg: 'bg-yellow-50',
			text: 'text-yellow-500',
			border: 'border-yellow-500',
		},
		violet: {
			bg: 'bg-violet-50',
			text: 'text-violet-500',
			border: 'border-violet-500',
		},
		blue: {
			bg: 'bg-blue-50',
			text: 'text-blue-500',
			border: 'border-blue-500',
		},
	}

	const getDefaultIcon = () => {
		if (title.toLowerCase().includes('talent'))
			return <Users className='w-5 h-5 text-blue-500' />
		if (title.toLowerCase().includes('companie'))
			return <Building2 className='w-5 h-5 text-green-600' />
		if (title.toLowerCase().includes('job'))
			return <Briefcase className='w-5 h-5 text-yellow-500' />
		if (title.toLowerCase().includes('assessment'))
			return <BarChart3 className='w-5 h-5 text-violet-500' />
		return <Users className='w-5 h-5 text-slate-500' />
	}

	return (
		<div className='h-36 p-5 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex justify-between items-start overflow-hidden'>
			{/* Left side */}
			<div className='flex flex-col justify-start items-start gap-4'>
				<div className='text-slate-500 text-base font-medium'>{title}</div>

				<div className='flex flex-col justify-start items-start gap-2'>
					<div className='text-slate-800 text-2xl font-semibold'>{value}</div>

					<div className='flex items-center gap-2'>
						{/* Arrow box */}
						<div
							className={`w-6 h-6 p-[3px] rounded-xl flex justify-center items-center ${
								trend === 'up' ? 'bg-green-100' : 'bg-red-100'
							}`}
						>
							{trend === 'up' ? (
								<ArrowUp className='w-3.5 h-3.5 text-green-600' />
							) : (
								<ArrowDown className='w-3.5 h-3.5 text-red-600' />
							)}
						</div>

						{/* Percentage + note */}
						<div className='flex items-center gap-1.5'>
							<p
								className={`text-xs font-normal ${
									trend === 'up' ? 'text-green-600' : 'text-red-600'
								}`}
							>
								{change}
							</p>
							<p className='text-xs text-slate-500 font-normal'>
								from last month
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Right side icon */}
			<div
				className={`w-11 h-11 p-3 rounded-lg flex justify-center items-center ${colors[color].bg}`}
			>
				{icon || getDefaultIcon()}
			</div>
		</div>
	)
}
