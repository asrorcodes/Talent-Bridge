import statistic1 from '@/assets/icons/statistic-hr1.png'
import statistic2 from '@/assets/icons/statistic-hr2.png'
import statistic3 from '@/assets/icons/statistic-hr3.png'
import Image from 'next/image'
import { FaCaretUp, FaChevronCircleRight } from 'react-icons/fa'
const Statistic = () => {
	return (
		<div
			className=' h-[220px] flex justify-between items-center px-10'
			style={{
				background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
			}}
		>
			<div className='w-[24%]  bg-white p-5 rounded-xl'>
				<div className='flex justify-between mb-5'>
					<Image src={statistic1} alt='Image' />
					<span className='flex gap-2 items-center text-green-600'>
						<h1>80.12%</h1>
						<FaCaretUp />
					</span>
				</div>
				<h1 className='text-xl text-gray-500 mb-3'>Total Open Jobs</h1>
				<h1 className='text-4xl font-bold'>12,000</h1>
			</div>
			<div className='w-[24%]  bg-white p-5 rounded-xl'>
				<div className='flex justify-between mb-5'>
					<Image src={statistic2} alt='Image' />
					<span className='flex gap-2 items-center text-yellow-500'>
						<h1>24.45%</h1>
						<FaCaretUp />
					</span>
				</div>
				<h1 className='text-xl text-gray-500 mb-3'>Total Active Talent</h1>
				<h1 className='text-4xl font-bold'>30 day</h1>
			</div>
			<div className='w-[24%]  bg-white p-5 rounded-xl'>
				<div className='flex justify-between mb-5'>
					<Image src={statistic3} alt='Image' />
					<span className='flex gap-2 items-center text-green-600'>
						<h1>12.24%</h1>
						<FaCaretUp />
					</span>
				</div>
				<h1 className='text-xl text-gray-500 mb-3'>Attendance</h1>
				<h1 className='text-4xl font-bold'>500</h1>
			</div>
			<div className='w-[24%]  bg-[#07B012]  p-5 rounded-xl relative h-[175px]'>
				<h1 className=' text-white font-semibold text-[20px] leading-[28px] tracking-[-0.012em]'>
					Post a job and find the right talent for your project.
				</h1>
				<button className='flex gap-2 items-center bg-white text-[#07B012] py-2 px-5 rounded-lg absolute bottom-2 right-2'>
					<span>Create job</span>
					<FaChevronCircleRight />
				</button>
			</div>
		</div>
	)
}

export default Statistic
