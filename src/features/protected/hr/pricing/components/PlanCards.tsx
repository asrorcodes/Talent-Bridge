'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import PricingPlanIcon from '@/assets/icons/pricing-plan-icon.svg'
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

function PlanCards({ plans }: PlanCardsProps) {
	return (
		<div className='grid gap-6 lg:grid-cols-2 xl:grid-cols-3 items-center'>
			{plans.map(plan => (
				<div
					key={plan.id}
					className={`relative flex flex-col rounded-3xl bg-[#F4F6FC] px-4 py-6
		${
			plan.id !== 'free'
				? 'border-t-8 border-[#07B012] min-h-[640px]'
				: 'min-h-[610px]'
		}
	`}
				>
					{/* Popular Tag */}
					{plan.popular && (
						<span className='absolute right-2 top-8 rotate-45 rounded-full bg-[#07B012] px-4 py-1 text-xs font-medium text-white'>
							Popular
						</span>
					)}

					<Image
						src={PricingPlanIcon}
						alt='pricing plan'
						width={40}
						height={40}
					/>

					<h3 className='pt-2 text-[22px] font-semibold leading-[28px] tracking-[0.35px] text-[#282727]'>
						{plan.name}
					</h3>

					<div className='mt-2 text-center'>
						<p className='bg-gradient-to-r from-[#232526] to-[#414345] bg-clip-text text-[46px] font-bold leading-[100%] tracking-[0px] text-transparent'>
							{plan.price}
						</p>
						<p className='text-[12px] font-normal leading-[16px] text-[#00040A4D]'>
							{plan.desc}
						</p>
						{plan.altPrice && (
							<p className='text-[12px] font-normal leading-[16px] text-[#00040A4D]'>
								{plan.altPrice}
							</p>
						)}
					</div>

					{/* CTA Button */}
					<Button
						className={`mt-4 h-12 w-full rounded-xl border border-[#07B012] text-[15px] font-semibold ${
							plan.current
								? 'bg-transparent text-[#07B012] hover:bg-green-50'
								: 'bg-[#07B012] text-white hover:bg-green-600'
						}`}
					>
						{plan.ctaPrimary ||
							(plan.current ? 'View Current Plan' : 'Buy now')}
					</Button>

					{/* Features */}
					<ul className='mt-8 space-y-2 text-sm text-gray-700'>
						{plan.features.map((f, i) => (
							<li
								key={`${plan.id}-${f.title}-${i}`}
								className='flex items-start gap-2'
							>
								<FaCheckCircle className='text-green-600' />
								<div>
									<h3 className='text-[12px] font-medium leading-[16px] tracking-[0px] text-[#364057]'>
										{f.title}
									</h3>
									{f.description && (
										<p className='mt-[2px] text-[12px] font-normal leading-[16px] tracking-[0px] text-[#697696]'>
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
