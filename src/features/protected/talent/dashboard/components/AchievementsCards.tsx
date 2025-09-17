import Image from 'next/image'
import Link from 'next/link'
import Microsoft from '@/assets/icons/microsoft.png'
import view from '@/assets/icons/view.svg'

const AchievementsCards = () => {
	const achievements = Array(3).fill({
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	})

	return (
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
	)
}

export default AchievementsCards
