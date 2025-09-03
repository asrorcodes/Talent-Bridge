import { StripteIcon, UzumIcon } from '@/assets/icons'
import Image from 'next/image'
import { FC } from 'react'

export const PaymentMethodSelector: FC = () => {
	return (
		<div className='flex w-full max-w-xl flex-col gap-5'>
			{/* Plan Card */}
			<div className='relative flex w-full flex-col gap-3 rounded-xl bg-green-600/5 p-4 shadow-sm'>
				<div className='flex items-end justify-between'>
					<h3 className='text-lg font-semibold tracking-tight text-neutral-800 md:text-xl'>
						Standard
					</h3>
					<span className='rounded-full bg-gray-950/5 px-3 py-1 text-xs font-medium text-gray-950/40'>
						For a week
					</span>
				</div>

				<div>
					<p className='text-2xl font-bold text-neutral-800 md:text-3xl'>
						12,000 sums
					</p>
					<p className='line-through text-sm text-gray-950/30 md:text-base'>
						32,000 sums
					</p>
				</div>

				{/* Accent bar */}
				<div className='absolute left-0 h-24 w-1 rounded-md bg-gradient-to-b from-green-500 to-green-600' />
			</div>

			{/* Divider */}
			<hr className='w-full border-slate-200' />

			{/* Payment Options */}
			<div className='flex w-full flex-col gap-3 sm:flex-row'>
				{[
					{
						icon: UzumIcon,
						alt: 'Uzum',
						border: 'border-green-600',
						hover: 'hover:bg-green-50',
					},
					{
						icon: StripteIcon,
						alt: 'Stripe',
						border: 'border-slate-200',
						hover: 'hover:bg-slate-50',
					},
				].map(({ icon, alt, border, hover }) => (
					<button
						key={alt}
						type='button'
						className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border ${border} bg-white px-3 transition ${hover}`}
					>
						<Image src={icon} alt={`${alt} icon`} />
					</button>
				))}
			</div>

			{/* Continue Button */}
			<button
				type='button'
				className='flex h-12 w-full items-center justify-center rounded-xl bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700'
			>
				Continue
			</button>
		</div>
	)
}
