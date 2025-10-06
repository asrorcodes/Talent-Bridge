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
		onChange(newValue.join(''))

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

	// 👉 Paste handler
	const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
		e.preventDefault()
		const pasted = e.clipboardData.getData('Text').replace(/\D/g, '') // faqat raqamlar
		if (!pasted) return

		// faqat kerakli uzunlikdagini olish
		const otpChars = pasted.slice(0, length).split('')
		const newValue = [...value.padEnd(length)].slice(0, length)

		otpChars.forEach((char, i) => {
			newValue[i] = char
			if (inputsRef.current[i]) {
				inputsRef.current[i].value = char
			}
		})

		onChange(newValue.join(''))

		// Oxirgi to‘ldirilgan inputdan keyingisiga focus
		const nextIdx = Math.min(otpChars.length, length - 1)
		inputsRef.current[nextIdx]?.focus()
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
					onPaste={handlePaste}
					className='w-12 h-12 border border-[#E2E6F5] rounded-lg text-center text-lg font-semibold focus:outline-[#07B012]'
				/>
			))}
		</div>
	)
}

export default OtpInput
