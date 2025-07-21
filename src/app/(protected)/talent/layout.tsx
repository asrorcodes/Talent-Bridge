'use client'
import { usePathname } from 'next/navigation'
import { SideBar } from '@/features/protected/talent'
import { Navbar } from '@/features/public'

export default function Layout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname()

	const hideLayout =
		pathname === '/talent/login' || pathname === '/talent/sign-up'

	if (hideLayout) {
		return <>{children}</>
	}

	return (
		<div>
			<Navbar />
			<div className='flex min-h-screen p-5 bg-blue-50'>
				<SideBar />
				<main className='flex-1 p-4'>{children}</main>
			</div>
		</div>
	)
}
