'use client'

import { CapabilitiesIcon } from '@/assets/icons'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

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

const PricingCards: React.FC<PricingCardsProps> = ({ cards }) => {
	return (
		<div className='pt-16'>
			<header className='mb-8 text-center'>
				<h3 className='font-bold text-[30px] leading-[100%] tracking-[20%] text-[#282F3D]'>
					Boost your{' '}
					<span className='bg-[#C7FAC3] rounded-[8px] px-1'>Talent Bridge</span>{' '}
					Capabilities
				</h3>
			</header>

			<div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3'>
				{cards.map(card => (
					<article
						key={card.id}
						className='relative bg-white rounded-xl border border-[#E2E6F5] p-4'
					>
						<Image src={CapabilitiesIcon} alt='CapabilitiesIcon icon' />
						<h3 className='mt-2 font-bold text-[16px] leading-[20px] tracking-[0%] text-[#282F3D]'>
							{card.title}
						</h3>
						<p className='mt-[6px] font-normal text-[12px] leading-[16px] tracking-[0%] text-[#697696]'>
							{card.description}
						</p>

						<div className='flex gap-3 mt-3'>
							<button className='w-full h-7 bg-[#F4F6FC] rounded-[6px] font-medium text-[12px] leading-[16px] tracking-[0%] text-[#364057] text-center align-middle'>
								{card.ctaPrimary}
							</button>
							<button className='w-full h-7 bg-[#07B012] rounded-[6px] font-medium text-[12px] leading-[16px] tracking-[0%] text-white text-center align-middle'>
								{card.ctaPrimary}
							</button>
						</div>
					</article>
				))}
			</div>
		</div>
	)
}

export default PricingCards
