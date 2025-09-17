'use client'

import Image from 'next/image'
import AchievementsCards from './AchievementsCards'
import Bro from '@/assets/icons/bro.svg'
import Medal1 from '@/assets/icons/medal1.png'
import Medal2 from '@/assets/icons/medal2.png'
import Medal3 from '@/assets/icons/medal3.png'
import checkMark from '@/assets/icons/checkmark.svg'
import edit from '@/assets/icons/edit.svg'
import view from '@/assets/icons/view.svg'
import { useProfile } from '../hooks/useProfile'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const ProfileCard: React.FC = () => {
	const { data: profile, isLoading, isError } = useProfile()

	if (isLoading) {
		return (
			<Card className='sm:min-w-[350px] p-6'>
				<CardContent className='flex flex-col gap-4'>
					<Skeleton className='w-14 h-14 rounded-full' />
					<Skeleton className='w-32 h-6 rounded-md' />
					<Skeleton className='w-24 h-4 rounded-md' />
				</CardContent>
			</Card>
		)
	}

	if (isError || !profile) {
		return (
			<Card className='sm:min-w-[350px] p-6 text-center'>
				<CardContent>
					<p className='text-red-500 font-medium'>Error loading profile</p>
				</CardContent>
			</Card>
		)
	}

	return (
		<div className='sm:min-w-[350px] flex flex-col gap-5'>
			{/* Profile Info */}
			<div className='w-full p-6 rounded-xl shadow-sm border border-gray-100 bg-white'>
				<div className='flex items-start justify-between mb-6'>
					<div className='flex items-start flex-wrap gap-4'>
						<Image
							src={profile.profileImageUrl || Bro}
							alt='Profile'
							width={56}
							height={56}
							className='rounded-full border-2 border-blue-100'
						/>
						<div>
							<h3 className='text-lg font-bold text-gray-900'>
								{profile.firstName} {profile.lastName}
							</h3>
							<p className='text-sm text-green-600 font-medium flex items-center gap-1'>
								{profile.roles[0]?.name || 'No role'}
								<Image src={checkMark} alt='verified' width={14} height={14} />
							</p>
						</div>
					</div>
					<div className='flex gap-3'>
						<button className='p-2 rounded-lg bg-[#EBEFFA]'>
							<Image src={edit} alt='edit' width={20} height={20} />
						</button>
						<button className='p-2 rounded-lg bg-[#EBEFFA]'>
							<Image src={view} alt='view' width={20} height={20} />
						</button>
					</div>
				</div>

				{/* Medals */}
				<div className='flex gap-2'>
					<Image
						src={Medal1}
						alt='Gold Medal'
						width={32}
						height={32}
						className='p-1 bg-amber-50 rounded-full'
					/>
					<Image
						src={Medal2}
						alt='Silver Medal'
						width={32}
						height={32}
						className='p-1 bg-slate-50 rounded-full'
					/>
					<Image
						src={Medal3}
						alt='Bronze Medal'
						width={32}
						height={32}
						className='p-1 bg-rose-50 rounded-full'
					/>
				</div>
			</div>

			{/* Achievements */}
			<AchievementsCards />
		</div>
	)
}

export default ProfileCard
