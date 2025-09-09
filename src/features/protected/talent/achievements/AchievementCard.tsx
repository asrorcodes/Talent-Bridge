'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import view from '@/assets/icons/view.svg'
import edit from '@/assets/icons/edit.svg'
import trash from '@/assets/icons/trash.svg'

type Props = {
	company: string
	title: string
	icon: any
	id: number
}

const ActionButton = ({
	icon,
	bg,
	alt,
	onClick,
}: {
	icon: any
	bg: string
	alt: string
	onClick?: () => void
}) => (
	<button
		onClick={onClick}
		className={`p-2 rounded-[10px] flex items-center justify-center ${bg}`}
	>
		<Image src={icon} alt={alt} width={18} height={18} />
	</button>
)

const AchievementCard: React.FC<Props> = ({ company, title, icon, id }) => {
	const router = useRouter()

	return (
		<div className='border border-gray-200 p-4 rounded-xl shadow-sm bg-white'>
			{/* Icon + View */}
			<div className='flex justify-between items-center mb-4'>
				<Image src={icon} alt={company} width={46} height={46} />
				<ActionButton
					icon={view}
					alt='view'
					bg='bg-[#EBEFFA]'
					onClick={() => router.push(`/talent/achievements/certificate/${id}`)}
				/>
			</div>

			{/* Title + Actions */}
			<div className='flex justify-between items-center'>
				<div>
					<h3 className='font-semibold'>{company}</h3>
					<p className='text-sm text-gray-600'>{title}</p>
				</div>
				<div className='flex space-x-2'>
					<ActionButton icon={edit} alt='edit' bg='bg-[#EBEFFA]' />
					<ActionButton icon={trash} alt='delete' bg='bg-[#E800001A]' />
				</div>
			</div>
		</div>
	)
}

export default AchievementCard
