import Image from 'next/image'
import Bro from '@/assets/icons/bro.svg'
import Medal1 from '@/assets/icons/medal1.png'
import Medal2 from '@/assets/icons/medal2.png'
import Medal3 from '@/assets/icons/medal3.png'
import Microsoft from '@/assets/icons/microsoft.png'
import checkMark from '@/assets/icons/checkmark.svg'
import edit from '@/assets/icons/edit.svg'
import view from '@/assets/icons/view.svg'

const ProfileCard: React.FC = () => {
	const achievements = [
		{
			company: 'Microsoft',
			title: 'Excel Data Analyst Expert',
			icon: Microsoft,
		},
		{
			company: 'Microsoft',
			title: 'Excel Data Analyst Expert',
			icon: Microsoft,
		},
		{
			company: 'Microsoft',
			title: 'Excel Data Analyst Expert',
			icon: Microsoft,
		},
		{
			company: 'Microsoft',
			title: 'Excel Data Analyst Expert',
			icon: Microsoft,
		},
	]

	return (
		<div className='w-[30%]'>
			{/* Profile Info */}
			<div className='p-6 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-gray-100 bg-white mb-6'>
				<div className='flex items-start justify-between mb-6'>
					<div>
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
								<Image src={checkMark} alt='icon' />
							</p>
						</div>
					</div>
					<div className='flex gap-3'>
						<button className='p-2 rounded-[10px] bg-[#EBEFFA]'>
							<Image src={edit} alt='edit' />
						</button>
						<button className='p-2 rounded-[10px] bg-[#EBEFFA]'>
							<Image src={view} alt='view' />
						</button>
					</div>
				</div>

				{/* Medals */}
				<div className='flex gap-2'>
					<div className='p-1 bg-amber-50 rounded-full'>
						<Image src={Medal1} alt='Gold Medal' width={32} height={32} />
					</div>
					<div className='p-1 bg-slate-50 rounded-full'>
						<Image src={Medal2} alt='Silver Medal' width={32} height={32} />
					</div>
					<div className='p-1 bg-rose-50 rounded-full'>
						<Image src={Medal3} alt='Bronze Medal' width={32} height={32} />
					</div>
				</div>
			</div>

			{/* Achievements */}
			<div className='rounded-xl shadow-[0_0_1px_0_#1C293D14] p-6 bg-white'>
				<h1 className='font-medium text-xl mb-3'>Achievements</h1>
				<div className='space-y-3'>
					{achievements.map((achieve, index) => (
						<div key={index} className='border border-gray-300 p-3 rounded-xl'>
							<div className='flex justify-between items-center mb-4'>
								<Image src={achieve.icon} alt={achieve.company} />
								<button className='p-2 rounded-[10px] bg-[#EBEFFA]'>
									<Image src={view} alt='view' />
								</button>
							</div>
							<div>
								<h1 className='font-semibold'>{achieve.company}</h1>
								<p className='text-sm text-gray-600'>{achieve.title}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default ProfileCard
