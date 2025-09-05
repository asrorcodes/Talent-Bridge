import * as React from 'react'
import { cn } from '@/lib/utils'

const Textarea = React.forwardRef<
	HTMLTextAreaElement,
	React.ComponentProps<'textarea'>
>(({ className, ...props }, ref) => {
	return (
		<textarea
			ref={ref}
			className={cn(
				// Default style
				'w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none  disabled:cursor-not-allowed disabled:opacity-50',
				className
			)}
			{...props}
		/>
	)
})

Textarea.displayName = 'Textarea'

export { Textarea }
