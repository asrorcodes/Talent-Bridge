import { BoldIcon } from '@/assets/icons'
import Image from 'next/image'
import { FC } from 'react'

interface FeatureListProps {
	features: string[]
}

export const FeatureList: FC<FeatureListProps> = ({ features }) => {
	return (
		<ul className='flex flex-col gap-6'>
			{features.map(feature => (
				<li key={feature} className='flex items-center gap-3'>
					<div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-300'>
						<Image src={BoldIcon} alt='bold icon' />
					</div>
					<span className='text-base font-semibold leading-tight text-neutral-800 md:text-lg'>
						{feature}
					</span>
				</li>
			))}
		</ul>
	)
}
