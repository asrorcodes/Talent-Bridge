'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { PricingPlanIcon } from '@/assets/icons'
import { FaCheckCircle } from 'react-icons/fa'

export type Plan = {
	id: string
	name: string
	price: string
	desc: string
	altPrice?: string
	current?: boolean
	popular?: boolean
	ctaPrimary?: string
	ctaSecondary?: string
	features: {
		title: string
		description?: string | null
	}[]
}

type PlanCardsProps = {
	plans: Plan[]
}

const PlanCards: React.FC<PlanCardsProps> = ({ plans }) => {
	return (
		<div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3'>
			{plans.map(plan => (
				<div
					key={plan.id}
					className={`relative rounded-3xl border bg-[#F4F6FC] py-6 px-4 flex flex-col`}
				>
					{/* Popular Tag */}
					{plan.popular && (
						<span className='absolute top-8 right-2 bg-[#07B012] text-white text-xs font-medium px-4 py-1 rounded-full rotate-45'>
							Popular
						</span>
					)}
					<Image src={PricingPlanIcon} alt='pricing plan' />
					<h3 className='font-semibold text-[#282727] text-[22px] leading-[28px] tracking-[0.35px] pt-2'>
						{plan.name}
					</h3>
					<div className='mt-2 text-center'>
						<p className='font-bold text-[46px] leading-[100%] tracking-[0px] bg-gradient-to-r from-[#232526] to-[#414345] bg-clip-text text-transparent'>
							{plan.price}
						</p>
						<p className='font-normal text-[12px] leading-[16px] text-[#00040A4D]'>
							{plan.desc}
						</p>
						{plan.altPrice && (
							<p className='font-normal text-[12px] leading-[16px] text-[#00040A4D]'>
								{plan.altPrice}
							</p>
						)}
					</div>

					{/* CTA Button */}
					<Button
						className={`w-full h-16 mt-4 rounded-xl font-semibold text-[15px] border border-[#07B012] ${
							plan.current
								? 'text-[#07B012] bg-transparent hover:bg-green-50'
								: 'bg-[#07B012] hover:bg-green-600 text-white'
						}`}
					>
						{plan.ctaPrimary ||
							(plan.current ? 'View Current Plan' : 'Buy now')}
					</Button>

					{/* Features */}
					<ul className='mt-8 space-y-2 text-sm text-gray-700'>
						{plan.features.map((f, i) => (
							<li key={i} className='flex items-start gap-2'>
								<FaCheckCircle className='text-green-600' />
								<div>
									<h3 className='font-medium text-[12px] leading-[16px] tracking-[0px] text-[#364057]'>
										{f.title}
									</h3>
									{f.description && (
										<p className='font-normal text-[12px] leading-[16px] tracking-[0px] text-[#697696] mt-[2px]'>
											{f.description}
										</p>
									)}
								</div>
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	)
}

export default PlanCards
