'use client'
import { usePathname } from 'next/navigation'
import { Navbar } from '@/features/protected/hr'
import SideBar from '@/features/protected/hr/dashboard/SideBar'

export default function Layout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname()

	const hideLayout = pathname === '/hr/login' || pathname === '/hr/sign-up'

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
