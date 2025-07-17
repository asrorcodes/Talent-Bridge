import React from 'react'
import {
	Faq,
	Hero,
	Opportunities,
	Revolution,
	Skills,
	Steps,
} from '@/features/public/index'

const HomePage: React.FC = () => {
	return (
		<div className='bg-white'>
			<Hero />
			<Opportunities />
			<Steps />
			<Revolution />
			<Skills />
			<Faq />
			{/* <Footer /> */}
		</div>
	)
}

export default HomePage
