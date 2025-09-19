'use client'

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from '@/components/ui/dialog'
import AchievementForm from './AchievementForm'
import { Achievement } from '../../api/achievementsApi'

type Props = {
	open: boolean
	onClose: () => void
	initialData?: Achievement
	onSubmit: (formData: FormData) => void
	isLoading?: boolean
}

const AchievementModal: React.FC<Props> = ({
	open,
	onClose,
	initialData,
	onSubmit,
	isLoading,
}) => {
	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
				<DialogHeader>
					<DialogTitle>
						{initialData ? 'Edit Achievement' : 'Add Achievement'}
					</DialogTitle>
					<DialogDescription>
						Fill in the form below to {initialData ? 'update' : 'add'} your
						achievement.
					</DialogDescription>
				</DialogHeader>

				<AchievementForm
					initialData={initialData}
					onSubmit={onSubmit}
					onCancel={onClose}
					isLoading={isLoading}
				/>
			</DialogContent>
		</Dialog>
	)
}

export default AchievementModal
