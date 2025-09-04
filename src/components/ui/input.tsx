import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				type={type}
				ref={ref}
				className={cn(
					// Base styles
					'flex h-11 w-full rounded-xl border border-[#E2E6F5] bg-white',
					'px-4 text-sm font-medium text-[#697696] placeholder:text-[#A1A8C3]',
					'focus-visible:outline-none  focus-visible:ring-offset-0',
					'disabled:cursor-not-allowed disabled:opacity-50',
					className
				)}
				{...props}
			/>
		)
	}
)

Input.displayName = 'Input'

export { Input }
