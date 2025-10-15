import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { QuestionForm } from './QuestionForm'
import { QuestionFormData } from '../types/question'
import { Role } from '../api/questionsApi'

interface QuestionModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	onSubmit: (data: QuestionFormData) => void
	initialData?: Partial<QuestionFormData>
	isLoading?: boolean
	roles: Role[]
	mode: 'add' | 'edit'
}

export const QuestionModal: React.FC<QuestionModalProps> = ({
	open,
	onOpenChange,
	onSubmit,
	initialData,
	isLoading,
	roles,
	mode,
}) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='max-w-2xl max-h-[90vh] overflow-y-auto'>
				<DialogHeader>
					<DialogTitle>
						{mode === 'add' ? 'Add New Question' : 'Edit Question'}
					</DialogTitle>
				</DialogHeader>
				<QuestionForm
					onSubmit={onSubmit}
					onCancel={() => onOpenChange(false)}
					initialData={initialData}
					isLoading={isLoading}
					roles={roles}
				/>
			</DialogContent>
		</Dialog>
	)
}
