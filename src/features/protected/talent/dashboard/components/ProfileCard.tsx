import Image from 'next/image'
import Bro from '@/assets/icons/bro.svg'
import Medal1 from '@/assets/icons/medal1.png'
import Medal2 from '@/assets/icons/medal2.png'
import Medal3 from '@/assets/icons/medal3.png'
import Microsoft from '@/assets/icons/microsoft.png'
import checkMark from '@/assets/icons/checkmark.svg'
import edit from '@/assets/icons/edit.svg'
import view from '@/assets/icons/view.svg'
import Link from 'next/link'

const ProfileCard: React.FC = () => {
	const achievements = Array(3).fill({
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	})

	return (
		<div className='flex flex-col gap-5'>
			{/* Profile Info */}
			<div className='w-full p-6 rounded-xl shadow-sm border border-gray-100 bg-white'>
				<div className='flex items-start justify-between mb-6'>
					<div className='flex gap-4'>
						<Image
							src={Bro}
							alt='Profile'
							width={56}
							height={56}
							className='rounded-full border-2 border-blue-100'
						/>
						<div>
							<h3 className='text-lg font-bold text-gray-900'>
								Akbarali Xasanov
							</h3>
							<p className='text-sm text-green-600 font-medium flex items-center gap-1'>
								Product Designer
								<Image src={checkMark} alt='verified' className='w-4 h-4' />
							</p>
						</div>
					</div>
					<div className='flex gap-3'>
						<button className='p-2 rounded-lg bg-[#EBEFFA]'>
							<Image src={edit} alt='edit' className='w-4 h-4' />
						</button>
						<button className='p-2 rounded-lg bg-[#EBEFFA]'>
							<Image src={view} alt='view' className='w-4 h-4' />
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
			<div className='rounded-xl shadow-sm p-6 bg-white'>
				<h2 className='font-medium text-xl mb-3'>Achievements</h2>
				<div className='space-y-3'>
					{achievements.map((achieve, idx) => (
						<div key={idx} className='border border-gray-300 p-3 rounded-xl'>
							<div className='flex justify-between items-center mb-4'>
								<Image
									src={achieve.icon}
									alt={achieve.company}
									className='w-8 h-8 object-contain'
								/>
								<button className='p-2 rounded-lg bg-[#EBEFFA]'>
									<Image src={view} alt='view' className='w-4 h-4' />
								</button>
							</div>
							<div>
								<h3 className='font-semibold'>{achieve.company}</h3>
								<p className='text-sm text-gray-600'>{achieve.title}</p>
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
			</div>
		</div>
	)
}

export default ProfileCard
