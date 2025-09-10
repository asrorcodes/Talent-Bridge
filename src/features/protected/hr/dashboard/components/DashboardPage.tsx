'use client'

import JobsCard from './JobsCard'
import ScheduleCard from './ScheduleCard'

const DashboardPage = () => {
	return (
		<section className='w-full flex flex-col gap-5 lg:flex-row'>
			<JobsCard />
			<ScheduleCard />
		</section>
	)
}

export default DashboardPage
