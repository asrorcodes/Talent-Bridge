'use client'

import Link from 'next/link'
import { IoHome } from 'react-icons/io5'
import { MdKeyboardArrowRight } from 'react-icons/md'

type BreadcrumbItem = {
	href: string
	label: string
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
	return (
		<div className='flex items-center gap-2 text-sm text-[#99A7C4]'>
			{/* Home ikonkasi */}
			<Link href={items[0]?.href || '/'}>
				<IoHome className='text-lg cursor-pointer hover:text-[#07B012]' />
			</Link>

			{items.map((item, index) => {
				const isLast = index === items.length - 1

				return (
					<div key={item.href} className='flex items-center gap-2'>
						{index > 0 && <MdKeyboardArrowRight className='text-base' />}

						{isLast ? (
							<span className='text-[#07B012] font-semibold'>{item.label}</span>
						) : (
							<Link
								href={item.href}
								className='hover:text-[#07B012] transition-colors'
							>
								{item.label}
							</Link>
						)}
					</div>
				)
			})}
		</div>
	)
}
