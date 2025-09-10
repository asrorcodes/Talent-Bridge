import { FeatureList } from './FeatureList'
import {
	Dialog,
	DialogTrigger,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from '@/components/ui/dialog'
import { PaymentMethodSelector } from './PaymentMethodSelector'
import { Button } from '@/components/ui/button'

export function PlanCard() {
	return (
		<div className='relative flex flex-col gap-4 overflow-hidden rounded-xl bg-green-600/5 p-5 shadow'>
			{/* Title */}
			<div className='flex items-end justify-between'>
				<h2 className='text-lg font-semibold leading-7 tracking-tight text-neutral-800 md:text-xl'>
					Standard
				</h2>
				<span className='rounded-full bg-gray-950/5 px-3 py-1 text-xs font-medium leading-none text-gray-950/40'>
					For a week
				</span>
			</div>

			{/* Features */}
			<FeatureList
				features={[
					'Weekly subscription instead of 5 days',
					'More than 10 rentals per week',
					'A few more bonuses',
				]}
			/>

			{/* Price */}
			<div>
				<p className='text-2xl font-bold leading-9 text-neutral-800 md:text-3xl'>
					12,000 sums
				</p>
				<p className='line-through text-sm leading-snug text-gray-950/30 md:text-base'>
					32,000 sums
				</p>
			</div>

			{/* Button with modal */}
			<Dialog>
				<DialogTrigger asChild>
					<Button className='flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-white transition-colors duration-200 hover:bg-cyan-600 md:text-lg'>
						View Current Plan
					</Button>
				</DialogTrigger>

				<DialogContent>
					<DialogHeader className='flex flex-row items-center justify-between'>
						<DialogTitle>Select Payment</DialogTitle>
					</DialogHeader>

					<DialogDescription className='hidden'>
						Choose your preferred payment method
					</DialogDescription>

					<PaymentMethodSelector />
				</DialogContent>
			</Dialog>

			{/* Decorative bar */}
			<div className='absolute left-[-4px] top-[140px] h-32 w-2 rounded-[10px] bg-gradient-to-b from-green-500 to-green-600' />
		</div>
	)
}
