import { JobsCard, ScheduleCard } from '..'

const DashboardPage = () => {
	return (
		<div className='flex justify-between gap-5'>
			<JobsCard />
			<ScheduleCard />
		</div>
	)
}

export default DashboardPage
