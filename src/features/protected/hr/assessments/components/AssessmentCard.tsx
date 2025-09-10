'use client'

import Image from 'next/image'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import componyLogo from '@/assets/icons/apple-logo.png'
import checkMark from '@/assets/icons/checkmark.svg'
import Link from 'next/link'

interface Props {
	title: string
	status: 'Active' | 'Completed' | 'Draft'
	company: string
	location: string
	description: string
	created: string
	due: string
	participants: number
}

const statusColors: Record<Props['status'], string> = {
	Active: 'bg-[#5CC41D] text-[#FFFFFF] shadow-[0px_1px_2px_0px_#1018280D]',
	Completed: 'bg-[#2F80ED] text-[#FFFFFF] shadow-[0px_1px_2px_0px_#1018280D]',
	Draft: 'bg-[#F2C94C] text-[#FFFFFF] shadow-[0px_1px_2px_0px_#1018280D]',
}

const AssessmentCard: React.FC<Props> = ({
	title,
	status,
	company,
	location,
	description,
	created,
	due,
	participants,
}) => {
	return (
		<Link href='#'>
			<Card className='mb-4 shadow-sm border border-[#E2E6F5] rounded-[12px]'>
				<CardHeader className='flex flex-row items-start gap-4 p-5'>
					<Image
						src={componyLogo}
						alt='company logo'
						className='w-12 h-12 object-contain'
					/>
					<div className='flex-1'>
						<CardTitle className='text-[#282F3D] font-semibold text-lg flex items-center gap-2'>
							{title}
						</CardTitle>
						<p className='text-gray-500 text-sm flex items-center gap-2'>
							{company} • {location}{' '}
							<Image src={checkMark} alt='verified' className='w-4 h-4' />
						</p>
					</div>
					<Badge className={`${statusColors[status]}`}>{status}</Badge>
				</CardHeader>

				<CardContent className='p-5 pt-0'>
					<p className='font-semibold text-[14px] leading-[20px] tracking-[0] text-[#000000] mb-4'>
						{description}
					</p>

					<div className='grid grid-cols-3 gap-5 text-sm text-gray-600'>
						<div className='bg-[#07B0120D] shadow-[0px_0px_1px_0px_#1C293D14] py-2 px-5 rounded-[12px] border-l-4 border-[#32C949]'>
							<p className='flex flex-col gap-2'>
								<span className='font-medium'>Created:</span> {created}
							</p>
						</div>
						<div className='bg-[#07B0120D] shadow-[0px_0px_1px_0px_#1C293D14] py-2 px-5 rounded-[12px] border-l-4 border-[#32C949]'>
							<p className='flex flex-col gap-2'>
								<span className='font-medium'>Due:</span> {due}
							</p>
						</div>
						<div className='bg-[#07B0120D] shadow-[0px_0px_1px_0px_#1C293D14] py-2 px-5 rounded-[12px] border-l-4 border-[#32C949]'>
							<p className='flex flex-col gap-2'>
								<span className='font-medium'>Participants:</span>{' '}
								{participants}
							</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</Link>
	)
}

export default AssessmentCard
