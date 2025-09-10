'use client'

import JobsCard from './JobsCard'
import ScheduleCard from './ScheduleCard'

const DashboardPage = () => {
	return (
		<section className='flex flex-col lg:flex-row gap-5 w-full'>
			<JobsCard />
			<ScheduleCard />
		</section>
	)
}

export default DashboardPage
