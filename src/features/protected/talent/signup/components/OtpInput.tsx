'use client'
import React, { useRef } from 'react'

const OtpInput = ({
	value,
	onChange,
	length = 6,
}: {
	value: string
	onChange: (val: string) => void
	length?: number
}) => {
	const inputsRef = useRef<HTMLInputElement[]>([])

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement>,
		idx: number
	) => {
		const val = e.target.value.replace(/[^0-9]/g, '')
		let newValue = value.split('')
		newValue[idx] = val
		const finalValue = newValue.join('')
		onChange(finalValue)

		// avtomatik keyingisiga o'tish
		if (val && idx < length - 1) {
			inputsRef.current[idx + 1]?.focus()
		}
	}

	const handleKeyDown = (
		e: React.KeyboardEvent<HTMLInputElement>,
		idx: number
	) => {
		if (e.key === 'Backspace' && !value[idx] && idx > 0) {
			inputsRef.current[idx - 1]?.focus()
		}
	}

	return (
		<div className='flex justify-center gap-3'>
			{Array.from({ length }).map((_, i) => (
				<input
					key={i}
					ref={el => {
						if (el) inputsRef.current[i] = el
					}}
					type='text'
					maxLength={1}
					value={value[i] || ''}
					onChange={e => handleChange(e, i)}
					onKeyDown={e => handleKeyDown(e, i)}
					className='w-12 h-12 border border-[#E2E6F5] rounded-lg text-center text-lg font-semibold focus:outline-[#07B012]'
				/>
			))}
		</div>
	)
}

export default OtpInput
