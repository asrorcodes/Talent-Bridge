'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import enFlag from '@/assets/icons/flags/en.svg'
import uzFlag from '@/assets/icons/flags/uz.svg'
import ruFlag from '@/assets/icons/flags/ru.svg'

const languages = [
	{ code: 'en', label: 'English', short: 'EN', flag: enFlag },
	{ code: 'uz', label: 'O‘zbek', short: 'UZ', flag: uzFlag },
	{ code: 'ru', label: 'Русский', short: 'RU', flag: ruFlag },
]

const LanguageSwitcher = () => {
	const [selectedLang, setSelectedLang] = useState(languages[0]) // default EN

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant='outline'
					className='flex items-center gap-2 h-9 px-3 text-sm font-medium rounded-lg border border-gray-300 bg-[#F4F6FB] hover:bg-gray-100 transition-colors'
				>
					<Image
						src={selectedLang.flag}
						alt={selectedLang.label}
						width={18}
						height={18}
						className='rounded-sm'
					/>
					<span className='text-[#282F3D]'>{selectedLang.short}</span>
				</Button>
			</DropdownMenuTrigger>

			<DropdownMenuContent align='end' className='rounded-lg p-2'>
				{languages.map(lang => (
					<DropdownMenuItem
						key={lang.code}
						className={`flex items-center gap-2 cursor-pointer rounded-md px-2 py-1 ${
							selectedLang.code === lang.code ? 'bg-gray-200 font-semibold' : ''
						}`}
						onClick={() => setSelectedLang(lang)}
					>
						<Image src={lang.flag} alt={lang.label} width={18} height={18} />
						<span>{lang.label}</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export default LanguageSwitcher
