'use client'

import React, { useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { IoTime } from 'react-icons/io5'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaUserTie } from 'react-icons/fa'
import { Badge } from '@/components/ui/badge'
import broAvatar from '@/assets/images/bro.png'
import InfoBox from '../../dashboard/components/InfoBox'
import { Checkbox } from '@/components/ui/checkbox'

interface TalentCardProps {
	id: string
	name: string
	role: string
	price: string
	avatar: string
	skills: string[]
}

const TalentCard: React.FC<TalentCardProps> = ({
	id,
	name,
	role,
	price,
	avatar,
	skills,
}) => {
	const encodedName = encodeURIComponent(name)

	const info = useMemo(
		() => [
			{
				label: 'Working hours overlap',
				value: '8 hours with your time zone',
				icon: <IoTime className='text-xl' />,
			},
			{
				label: 'Time zone',
				value: 'Uzbekistan (GMT+5:00)',
				icon: <HiOutlineGlobeAlt className='text-xl' />,
			},
			{
				label: 'Professional experience',
				value: '3 years',
				icon: <FaUserTie className='text-xl' />,
			},
		],
		[]
	)

	return (
		<div className='flex gap-[14px] w-full rounded-2xl p-5 shadow-[0_0_1px_0_#1C293D14] border border-[#E2E6F5] mt-5 transition bg-white'>
			<Checkbox className='data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 mt-1' />
			<Link href={`/hr/dashboard/talent-details/${encodedName}`}>
				{/* Header */}
				<div className='flex justify-between items-start'>
					<div className='flex items-center gap-4'>
						<Image
							src={broAvatar}
							alt={name}
							width={50}
							height={50}
							className='rounded-full object-cover'
						/>
						<div>
							<h3 className='font-semibold text-[#282F3D]'>{name}</h3>
							<p className='text-sm text-[#697696] mt-1'>{role}</p>
						</div>
					</div>
					<span className='text-xs font-medium text-[#07B012] bg-[#07B0121A] px-3 py-1 rounded-full'>
						Open to offers
					</span>
				</div>

				{/* Price */}
				<p className='text-[#282F3D] text-lg font-semibold mt-4'>
					{price}
					<span className='text-sm font-normal text-[#697696]'> / month</span>
				</p>

				{/* InfoBoxes */}
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
					{info.map((item, idx) => (
						<InfoBox key={idx} {...item} />
					))}
				</div>

				{/* Skills */}
				<div className='flex flex-wrap gap-2 mt-5'>
					{skills.map(skill => (
						<Badge
							key={skill}
							variant='secondary'
							className='text-sm px-3 py-1 bg-[#F2F4F7] text-[#344054] rounded-fullfont-medium text-[12px] leading-5 tracking-normal text-center'
						>
							{skill}
						</Badge>
					))}
				</div>
			</Link>
		</div>
	)
}

export default TalentCard
