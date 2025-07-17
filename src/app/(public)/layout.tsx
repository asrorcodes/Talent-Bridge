import { Footer, Navbar } from '@/features/public'

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div className='min-h-screen bg-gray-50'>
			<Navbar />
			<main>{children}</main>
			<Footer />
		</div>
	)
}
