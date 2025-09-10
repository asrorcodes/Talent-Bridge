import UzumIcon from '@/assets/icons/uzum-icon.svg'
import StripteIcon from '@/assets/icons/stripe-icon.svg'
import Image from 'next/image'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function PaymentMethodSelector() {
	const paymentOptions = [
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
	]

	return (
		<div className='flex w-full max-w-xl flex-col gap-5'>
			{/* Plan Card */}
			<Card className='relative overflow-hidden border-none bg-green-600/5 shadow-sm'>
				<div className='absolute left-0 h-24 w-1 rounded-md bg-gradient-to-b from-green-500 to-green-600' />
				<CardHeader className='flex flex-row items-end justify-between p-4'>
					<h3 className='text-lg font-semibold tracking-tight text-neutral-800 md:text-xl'>
						Standard
					</h3>
					<span className='rounded-full bg-gray-950/5 px-3 py-1 text-xs font-medium text-gray-950/40'>
						For a week
					</span>
				</CardHeader>
				<CardContent className='p-4 pt-0'>
					<p className='text-2xl font-bold text-neutral-800 md:text-3xl'>
						12,000 sums
					</p>
					<p className='line-through text-sm text-gray-950/30 md:text-base'>
						32,000 sums
					</p>
				</CardContent>
			</Card>

			{/* Divider */}
			<hr className='w-full border-slate-200' />

			{/* Payment Options */}
			<div className='flex w-full flex-col gap-3 sm:flex-row'>
				{paymentOptions.map(({ icon, alt, border, hover }) => (
					<Button
						key={alt}
						variant='outline'
						className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border ${border} bg-white px-3 transition ${hover}`}
					>
						<Image src={icon} alt={`${alt} icon`} />
					</Button>
				))}
			</div>

			{/* Continue Button */}
			<Button className='h-12 w-full rounded-xl bg-green-600 font-semibold text-white transition hover:bg-green-700'>
				Continue
			</Button>
		</div>
	)
}
