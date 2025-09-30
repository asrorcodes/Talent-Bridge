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
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import enFlag from '@/assets/icons/flags/en.svg'
import uzFlag from '@/assets/icons/flags/uz.svg'
import ruFlag from '@/assets/icons/flags/ru.svg'

const languages = [
	{ code: 'en', label: 'English', short: 'EN', flag: enFlag },
	{ code: 'uz', label: 'O‘zbek', short: 'UZ', flag: uzFlag },
	{ code: 'ru', label: 'Русский', short: 'RU', flag: ruFlag },
]

const LanguageSwitcher = () => {
	const [selectedLang, setSelectedLang] = useState(languages[0])

	// Mobile version with bottom sheet
	const MobileLanguageSheet = () => (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant='outline'
					className='flex items-center gap-2 h-9 px-3 text-sm font-medium rounded-lg border border-gray-300 bg-[#F4F6FB] hover:bg-gray-100 transition-colors md:hidden'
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
			</SheetTrigger>
			<SheetContent side='bottom' className='rounded-t-2xl'>
				<SheetHeader className='text-left mb-4'>
					<SheetTitle className='text-lg'>Select Language</SheetTitle>
				</SheetHeader>
				<div className='space-y-2'>
					{languages.map(lang => (
						<button
							key={lang.code}
							className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition-colors ${
								selectedLang.code === lang.code
									? 'bg-green-50 border border-green-200 text-green-700'
									: 'bg-gray-50 hover:bg-gray-100'
							}`}
							onClick={() => {
								setSelectedLang(lang)
								// Close sheet logic would go here
							}}
						>
							<Image src={lang.flag} alt={lang.label} width={24} height={24} />
							<span className='flex-1 text-base'>{lang.label}</span>
							{selectedLang.code === lang.code && (
								<svg
									className='w-5 h-5 text-green-600'
									fill='currentColor'
									viewBox='0 0 20 20'
								>
									<path
										fillRule='evenodd'
										d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
										clipRule='evenodd'
									/>
								</svg>
							)}
						</button>
					))}
				</div>
			</SheetContent>
		</Sheet>
	)

	return (
		<>
			{/* Mobile Version */}
			<div className='md:hidden'>
				<MobileLanguageSheet />
			</div>

			{/* Desktop Version */}
			<div className='hidden md:block'>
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

					<DropdownMenuContent align='end' className='rounded-lg p-2 w-48'>
						{languages.map(lang => (
							<DropdownMenuItem
								key={lang.code}
								className={`flex items-center gap-2 cursor-pointer rounded-md px-2 py-1.5 text-sm ${
									selectedLang.code === lang.code
										? 'bg-gray-100 font-semibold'
										: ''
								}`}
								onClick={() => setSelectedLang(lang)}
							>
								<Image
									src={lang.flag}
									alt={lang.label}
									width={18}
									height={18}
								/>
								<span>{lang.label}</span>
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</>
	)
}

export default LanguageSwitcher
