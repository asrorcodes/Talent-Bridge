import { AdminNavbar, AdminSidebar } from '@/features/protected/admin'

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className='flex h-screen overflow-hidden bg-white'>
			<AdminSidebar />
			<div className='flex flex-1 flex-col overflow-hidden'>
				<AdminNavbar />
				<main className='flex-1 overflow-y-auto p-6 bg-white'>{children}</main>
			</div>
		</div>
	)
}
