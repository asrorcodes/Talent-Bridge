import { PlanCard } from './PlanCard'

function MyPlanPage() {
	return (
		<section className='flex w-full flex-col gap-5 rounded-2xl bg-white p-5 shadow-[0px_0px_1px_0px_#1C293D14]'>
			<h2 className='text-xl font-bold leading-7 text-slate-800 md:text-2xl'>
				Your plan
			</h2>
			<PlanCard />
		</section>
	)
}

export default MyPlanPage
