'use client'

import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'

const Error: React.FC<{ message?: string }> = ({
	message = 'Something went wrong. Please try again.',
}) => {
	return (
		<Alert variant='destructive' className='mb-4'>
			<AlertTitle>Error</AlertTitle>
			<AlertDescription>{message}</AlertDescription>
		</Alert>
	)
}

export default Error
