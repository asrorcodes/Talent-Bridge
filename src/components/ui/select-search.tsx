'use client'

import React, { useState } from 'react'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'

interface SearchableSelectProps {
	options: { value: string; label: string }[]
	placeholder?: string
	onChange: (value: string) => void
	value?: string
	className?: string // yangi prop, styling uchun
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
	options,
	placeholder = 'Select...',
	onChange,
	value,
	className = '',
}) => {
	const [search, setSearch] = useState('')

	const filteredOptions = options.filter(opt =>
		opt.label.toLowerCase().includes(search.toLowerCase())
	)

	return (
		<Select value={value} onValueChange={onChange}>
			<SelectTrigger className={className}>
				<SelectValue placeholder={placeholder} />
			</SelectTrigger>
			<SelectContent className={`w-full`}>
				<div className='p-2'>
					<Input
						placeholder='Search...'
						value={search}
						onChange={e => setSearch(e.target.value)}
						className='mb-2'
					/>
					{filteredOptions.length > 0 ? (
						filteredOptions.map(opt => (
							<SelectItem key={opt.value} value={opt.value}>
								{opt.label}
							</SelectItem>
						))
					) : (
						<div className='px-4 py-2 text-gray-500'>No results found</div>
					)}
				</div>
			</SelectContent>
		</Select>
	)
}

export default SearchableSelect
