'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
	{
		label: 'Home',
		href: '/talent/dashboard',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M20.0402 6.82L14.2802 2.79C12.7102 1.69 10.3002 1.75 8.79023 2.92L3.78023 6.83C2.78023 7.61 1.99023 9.21 1.99023 10.47V17.37C1.99023 19.92 4.06023 22 6.61023 22H17.3902C19.9402 22 22.0102 19.93 22.0102 17.38V10.6C22.0102 9.25 21.1402 7.59 20.0402 6.82ZM12.7502 18C12.7502 18.41 12.4102 18.75 12.0002 18.75C12.0002 18.75 12.0002 18.75 12.0002 18.75C11.5902 18.75 11.2502 18.41 11.2502 18V15C11.2502 14.59 11.5902 14.25 12.0002 14.25C12.4102 14.25 12.7502 14.59 12.7502 15V18Z' />
			</svg>
		),
	},
	{
		label: 'Assessments',
		href: '/talent/assessments',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M15.8 2.21C15.39 1.8 14.68 2.08 14.68 2.65V6.14C14.68 7.6 15.92 8.81 17.43 8.81C18.38 8.82 19.7 8.82 20.83 8.82C21.4 8.82 21.7 8.15 21.3 7.75C19.86 6.3 17.28 3.69 15.8 2.21Z' />
				<path d='M20.5 10.19H17.61C15.24 10.19 13.31 8.26 13.31 5.89V3C13.31 2.45 12.86 2 12.31 2H8.07C4.99 2 2.5 4 2.5 7.57V16.43C2.5 20 4.99 22 8.07 22H15.93C19.01 22 21.5 20 21.5 16.43V11.19C21.5 10.64 21.05 10.19 20.5 10.19ZM11.5 17.75H7.5C7.09 17.75 6.75 17.41 6.75 17C6.75 16.59 7.09 16.25 7.5 16.25H11.5C11.91 16.25 12.25 16.59 12.25 17C12.25 17.41 11.91 17.75 11.5 17.75ZM13.5 13.75H7.5C7.09 13.75 6.75 13.41 6.75 13C6.75 12.59 7.09 12.25 7.5 12.25H13.5C13.91 12.25 14.25 12.59 14.25 13C14.25 13.41 13.91 13.75 13.5 13.75Z' />
			</svg>
		),
	},
	{
		label: 'Achievements',
		href: '/talent/achievements',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M17.81 5.49V6.23L14.27 4.18C12.93 3.41 11.06 3.41 9.73 4.18L6.19 6.24V5.49C6.19 3.24 7.42 2 9.67 2H14.33C16.58 2 17.81 3.24 17.81 5.49Z' />
				<path d='M17.84 7.97L17.7 7.9L16.34 7.12L13.52 5.49C12.66 4.99 11.34 4.99 10.48 5.49L7.66 7.11L6.3 7.91L6.12 8C4.37 9.18 4.25 9.4 4.25 11.29V15.81C4.25 17.7 4.37 17.92 6.16 19.13L10.48 21.62C10.91 21.88 11.45 21.99 12 21.99C12.54 21.99 13.09 21.87 13.52 21.62L17.88 19.1C19.64 17.92 19.75 17.71 19.75 15.81V11.29C19.75 9.4 19.63 9.18 17.84 7.97ZM14.79 13.5L14.18 14.25C14.08 14.36 14.01 14.57 14.02 14.72L14.08 15.68C14.12 16.27 13.7 16.57 13.15 16.36L12.26 16C12.12 15.95 11.89 15.95 11.75 16L10.86 16.35C10.31 16.57 9.89 16.26 9.93 15.67L9.99 14.71C10 14.56 9.93 14.35 9.83 14.24L9.21 13.5C8.83 13.05 9 12.55 9.57 12.4L10.5 12.16C10.65 12.12 10.82 11.98 10.9 11.86L11.42 11.06C11.74 10.56 12.25 10.56 12.58 11.06L13.1 11.86C13.18 11.99 13.36 12.12 13.5 12.16L14.43 12.4C15 12.55 15.17 13.05 14.79 13.5Z' />
			</svg>
		),
	},
	{
		label: 'Messages',
		href: '/talent/messages',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M20 6.75C21.5188 6.75 22.75 5.51878 22.75 4C22.75 2.48122 21.5188 1.25 20 1.25C18.4812 1.25 17.25 2.48122 17.25 4C17.25 5.51878 18.4812 6.75 20 6.75Z' />
				<path d='M19.04 8.15C17.47 7.81 16.19 6.53 15.85 4.96C15.72 4.35 15.71 3.76 15.82 3.2C15.95 2.58 15.49 2 14.85 2H7C4.24 2 2 4.24 2 7V13.95C2 16.71 4.24 18.95 7 18.95H8.5C8.78 18.95 9.14 19.13 9.3 19.35L10.8 21.34C11.46 22.22 12.54 22.22 13.2 21.34L14.7 19.35C14.89 19.1 15.18 18.95 15.5 18.95H17.01C19.77 18.95 22 16.72 22 13.96V9.15C22 8.52 21.42 8.06 20.8 8.18C20.24 8.28 19.65 8.28 19.04 8.15ZM8 12C7.44 12 7 11.55 7 11C7 10.45 7.44 10 8 10C8.55 10 9 10.45 9 11C9 11.55 8.56 12 8 12ZM12 12C11.44 12 11 11.55 11 11C11 10.45 11.44 10 12 10C12.55 10 13 10.45 13 11C13 11.55 12.56 12 12 12ZM16 12C15.44 12 15 11.55 15 11C15 10.45 15.44 10 16 10C16.55 10 17 10.45 17 11C17 11.55 16.56 12 16 12Z' />
			</svg>
		),
	},
	{
		label: 'Discover',
		href: '/talent/discover',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M12 2C6.49 2 2 6.49 2 12C2 17.51 6.49 22 12 22C17.51 22 22 17.51 22 12C22 6.49 17.51 2 12 2ZM10.5 16.13C9.05 16.13 7.88 14.95 7.88 13.51C7.88 10.41 10.4 7.89 13.5 7.89C14.95 7.89 16.12 9.07 16.12 10.51C16.12 13.6 13.6 16.13 10.5 16.13Z' />
			</svg>
		),
	},
	{
		label: 'Profile',
		href: '/talent/profile',
		icon: (
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='currentColor'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path d='M11.9991 2C9.37907 2 7.24907 4.13 7.24907 6.75C7.24907 9.32 9.25907 11.4 11.8791 11.49C11.9591 11.48 12.0391 11.48 12.0991 11.49C12.1191 11.49 12.1291 11.49 12.1491 11.49C12.1591 11.49 12.1591 11.49 12.1691 11.49C14.7291 11.4 16.7391 9.32 16.7491 6.75C16.7491 4.13 14.6191 2 11.9991 2Z' />
				<path d='M17.0791 14.15C14.2891 12.29 9.73907 12.29 6.92907 14.15C5.65907 15 4.95907 16.15 4.95907 17.38C4.95907 18.61 5.65907 19.75 6.91907 20.59C8.31907 21.53 10.1591 22 11.9991 22C13.8391 22 15.6791 21.53 17.0791 20.59C18.3391 19.74 19.0391 18.6 19.0391 17.36C19.0291 16.13 18.3391 14.99 17.0791 14.15Z' />
			</svg>
		),
	},
]

// Mobile Sidebar Component
export const MobileSideBar = ({ onItemClick }: { onItemClick: () => void }) => {
	const pathname = usePathname()

	return (
		<nav className='space-y-1 p-4'>
			{menuItems.map(item => {
				const isActive = pathname.startsWith(item.href)
				return (
					<Link
						key={item.href}
						href={item.href}
						onClick={onItemClick}
						className={`flex items-center gap-3 p-3 rounded-md transition-colors hover:text-[#282F3D] ${
							isActive ? 'text-[#282F3D] bg-gray-100' : 'text-[#99A7C4]'
						}`}
					>
						{item.icon}
						<span className='font-medium text-base leading-6 tracking-[0.16px]'>
							{item.label}
						</span>
					</Link>
				)
			})}
		</nav>
	)
}

const SideBar = () => {
	const pathname = usePathname()

	return (
		<>
			{/* Desktop Sidebar */}
			<div className='hidden lg:block w-64 min-h-screen p-4'>
				<nav className='space-y-2'>
					{menuItems.map(item => {
						const isActive = pathname.startsWith(item.href)
						return (
							<Link
								key={item.href}
								href={item.href}
								className={`flex items-center gap-3 p-2 rounded-md transition-colors hover:text-[#282F3D] ${
									isActive ? 'text-[#282F3D]' : 'text-[#99A7C4]'
								}`}
							>
								{item.icon}
								<span className='font-medium text-base leading-6 tracking-[0.16px]'>
									{item.label}
								</span>
							</Link>
						)
					})}
				</nav>
			</div>
		</>
	)
}

export default SideBar
