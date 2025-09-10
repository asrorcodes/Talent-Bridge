'use client'

import CapabilitiesIcon from '@/assets/icons/capabilities-icon.svg'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export type Card = {
	id: string
	title: string
	subtitle: string
	description: string
	ctaPrimary: string
	ctaSecondary: string
}

type PricingCardsProps = {
	cards: Card[]
}

export function PricingCards({ cards }: PricingCardsProps) {
	return (
		<div className='pt-16'>
			<header className='mb-8 text-center'>
				<h3 className='text-[30px] font-bold leading-[100%] tracking-[20%] text-[#282F3D]'>
					Boost your{' '}
					<span className='rounded-[8px] bg-[#C7FAC3] px-1'>Talent Bridge</span>{' '}
					Capabilities
				</h3>
			</header>

			<div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3'>
				{cards.map(card => (
					<article
						key={card.id}
						className='relative rounded-xl border border-[#E2E6F5] bg-white p-4'
					>
						<Image
							src={CapabilitiesIcon}
							alt='Capabilities icon'
							width={40}
							height={40}
						/>

						<h3 className='mt-2 text-[16px] font-bold leading-[20px] tracking-[0%] text-[#282F3D]'>
							{card.title}
						</h3>
						<p className='mt-[6px] text-[12px] font-normal leading-[16px] tracking-[0%] text-[#697696]'>
							{card.description}
						</p>

						<div className='mt-3 flex gap-3'>
							<Button
								variant='outline'
								size='sm'
								className='h-7 w-full rounded-[6px] bg-[#F4F6FC] text-[12px] font-medium leading-[16px] tracking-[0%] text-[#364057] hover:bg-[#E8EBF5]'
							>
								{card.ctaPrimary}
							</Button>

							<Button
								size='sm'
								className='h-8 w-full rounded-[6px] bg-[#07B012] text-[12px] font-medium leading-[16px] tracking-[0%] text-white hover:bg-green-600'
							>
								{card.ctaSecondary}
							</Button>
						</div>
					</article>
				))}
			</div>
		</div>
	)
}

export default PricingCards
