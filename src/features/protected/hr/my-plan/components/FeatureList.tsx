import BoldIcon from '@/assets/icons/bold-icon.svg'
import Image from 'next/image'

interface FeatureListProps {
	features: string[]
}

export function FeatureList({ features }: FeatureListProps) {
	return (
		<ul className='flex flex-col gap-6'>
			{features.map((feature, idx) => (
				<li key={`${feature}-${idx}`} className='flex items-center gap-3'>
					<div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-300'>
						<Image src={BoldIcon} alt='bold icon' width={20} height={20} />
					</div>
					<span className='text-base font-semibold leading-tight text-neutral-800 md:text-lg'>
						{feature}
					</span>
				</li>
			))}
		</ul>
	)
}
