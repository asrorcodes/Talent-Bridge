'use client'

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Search } from 'lucide-react'

const payments = [
	{
		id: 1,
		invoice: 'UZ-150823',
		invoiceDate: '15.08.2025',
		dueDate: '09.08.2025 18:00',
		amount: '1,200,000 UZS',
		status: 'Paid',
	},
	{
		id: 2,
		invoice: 'UZ-150823',
		invoiceDate: '15.08.2025',
		dueDate: '09.08.2025 18:00',
		amount: '1,200,000 UZS',
		status: 'Unpaid',
	},
	{
		id: 3,
		invoice: 'UZ-150823',
		invoiceDate: '15.08.2025',
		dueDate: '09.08.2025 18:00',
		amount: '1,200,000 UZS',
		status: 'Cancelled',
	},
]

const statusColors: Record<string, string> = {
	Paid: 'bg-green-100 text-green-700',
	Unpaid: 'bg-blue-100 text-blue-700',
	Cancelled: 'bg-red-100 text-red-700',
}

const PaymentHistoryPage = () => {
	return (
		<section className='flex w-full flex-col gap-5 rounded-2xl bg-white p-6 shadow-[0px_0px_1px_0px_#1C293D14]'>
			<h2 className='text-xl font-bold leading-7 text-slate-800 md:text-2xl'>
				Payment history
			</h2>

			{/* Filters */}
			<div className='grid grid-cols-4 gap-3'>
				{/* Search input with icon */}
				<div className='relative'>
					<Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
					<Input placeholder='Search' className='pl-11' />
				</div>

				<Input type='date' placeholder='from' />
				<Input type='date' placeholder='to' />

				<Select>
					<SelectTrigger>
						<SelectValue placeholder='Status' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='all'>All</SelectItem>
						<SelectItem value='paid'>Paid</SelectItem>
						<SelectItem value='unpaid'>Unpaid</SelectItem>
						<SelectItem value='cancelled'>Cancelled</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* Table */}
			<Table>
				<TableHeader className='bg-[#F4F6FC]'>
					<TableRow>
						<TableHead>#</TableHead>
						<TableHead>Invoice number</TableHead>
						<TableHead>Invoice date</TableHead>
						<TableHead>Due date</TableHead>
						<TableHead>Amount</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{payments.map(p => (
						<TableRow key={p.id}>
							<TableCell>{p.id}</TableCell>
							<TableCell>{p.invoice}</TableCell>
							<TableCell>{p.invoiceDate}</TableCell>
							<TableCell>{p.dueDate}</TableCell>
							<TableCell>{p.amount}</TableCell>
							<TableCell>
								<Badge className={statusColors[p.status]}>{p.status}</Badge>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</section>
	)
}

export default PaymentHistoryPage
