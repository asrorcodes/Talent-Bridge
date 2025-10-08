'use client'

import Image from 'next/image'
import Bro from '@/assets/icons/bro.svg'
import Medal1 from '@/assets/icons/medal1.png'
import Medal2 from '@/assets/icons/medal2.png'
import Medal3 from '@/assets/icons/medal3.png'
import checkMark from '@/assets/icons/checkmark.svg'
import edit from '@/assets/icons/edit.svg'
import view from '@/assets/icons/view.svg'
import { useProfile } from '../hooks/useProfile'
import { useAchievements } from '../../achievements/hooks/useAchievements'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Error from '@/components/common/Error'
import ProfileCardSkeleton from './ProfileCardSkeleton'
import profileCircle from '@/assets/icons/profile-circle.svg'

const ProfileCard: React.FC = () => {
	const router = useRouter()
	const { data: profile, isLoading, isError } = useProfile()
	const { data: achievements } = useAchievements()

	if (isLoading) return <ProfileCardSkeleton />

	if (isError || !profile) {
		return <Error message='Error loading profile' />
	}

	return (
		<div className='sm:min-w-[350px] flex flex-col gap-5'>
			{/* Profile Info */}
			<div className='w-full p-6 rounded-xl shadow-sm border border-gray-100 bg-white'>
				<div className='flex items-start justify-between mb-6'>
					<div className='flex items-start flex-wrap gap-4'>
						<Image
							src={profile.profileImageUrl || profileCircle}
							alt='Profile'
							width={64}
							height={64}
							className='rounded-full border-2 border-green-200 bg-gray-100 w-16 h-16 object-cover'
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
						<Link href='/talent/profile'>
							<div className='w-10 h-10 flex items-center justify-center rounded-lg bg-[#EBEFFA]'>
								<Image src={edit} alt='edit' />
							</div>
						</Link>

						<Link href='/talent/profile'>
							<div className='w-10 h-10 flex items-center justify-center rounded-lg bg-[#EBEFFA]'>
								<Image src={view} alt='view' />
							</div>
						</Link>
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
			<div className='rounded-xl shadow-sm p-6 bg-white'>
				<h2 className='font-medium text-xl mb-3'>Achievements</h2>

				{achievements && achievements.length > 0 ? (
					<>
						<div className='space-y-3'>
							{achievements.slice(0, 3).map(achieve => (
								<div
									key={achieve.id}
									className='border border-gray-300 p-3 rounded-xl'
								>
									<div className='flex justify-between items-center mb-4'>
										{achieve.company.logoUrl && (
											<Image
												src={achieve.company.logoUrl}
												alt={achieve.company.name}
												width={32}
												height={32}
												className='object-contain rounded w-8 h-8'
											/>
										)}
										<button
											className='p-2 rounded-lg bg-[#EBEFFA]'
											onClick={() =>
												router.push(
													`/talent/achievements/certificate/${achieve.id}`
												)
											}
										>
											<Image src={view} alt='view' width={16} height={16} />
										</button>
									</div>
									<div>
										<h3 className='font-semibold'>{achieve.certificateName}</h3>
										<p className='text-sm text-gray-600'>
											{achieve.company.name}
										</p>
									</div>
								</div>
							))}
						</div>

						{/* View all */}
						<div className='mt-4 text-center'>
							<Link
								href='/talent/achievements'
								className='text-green-600 font-medium hover:underline'
							>
								View all
							</Link>
						</div>
					</>
				) : (
					<p className='text-gray-500 text-center'>No achievements yet</p>
				)}
			</div>
		</div>
	)
}

export default ProfileCard
