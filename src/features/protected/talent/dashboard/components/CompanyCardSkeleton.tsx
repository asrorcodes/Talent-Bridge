import { Skeleton } from '@/components/ui/skeleton'

const CompanyCardSkeleton: React.FC = () => {
	return (
		<div className='p-5 rounded-lg border border-gray-200'>
			<div className='flex items-start gap-4'>
				<Skeleton className='w-20 h-20 rounded-md' />
				<div className='flex-1 space-y-2'>
					<Skeleton className='w-1/2 h-6' />
					<Skeleton className='w-1/3 h-4' />
					<Skeleton className='w-full h-12 mt-2' />
					<div className='flex justify-between mt-4'>
						<Skeleton className='w-24 h-8 rounded-lg' />
						<Skeleton className='w-12 h-6' />
					</div>
				</div>
			</div>
		</div>
	)
}

export default CompanyCardSkeleton
