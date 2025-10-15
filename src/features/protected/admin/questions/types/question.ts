import { z } from 'zod'

export const optionSchema = z.object({
	id: z.number().optional(),
	optionText: z.string().min(1, 'Option text is required'),
	isCorrect: z.boolean(),
})

export const questionFormSchema = z.object({
	questionText: z.string().min(1, 'Question text is required'),
	difficultyLevel: z.enum(['EASY', 'MEDIUM', 'HARD']),
	roleIds: z.array(z.number()).min(1, 'At least one role must be selected'),
	options: z.array(optionSchema).min(2, 'At least two options are required'),
	theoreticalAnswer: z.string().optional(),
})

export type QuestionFormData = z.infer<typeof questionFormSchema>
