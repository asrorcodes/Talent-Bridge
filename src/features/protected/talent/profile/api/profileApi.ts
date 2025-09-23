import axiosInstance from '@/shared/api/axiosInstance'

// --- Interfaces ---
export interface Role {
	id: number
	name: string
	description: string
}
export interface Skill {
	id: number
	name: string
	description: string
}

export interface Company {
	id: number
	name: string
	website: string
	logoUrl: string
	description: string
	industry: string
	location: string
	isVerified: boolean
}

export interface WorkExperience {
	id: number
	company: Company
	jobTitle: string
	startDate: string
	endDate: string
	isCurrent: boolean
	description: string
	displayOrder: number
}

export interface University {
	id: number
	name: string
	website: string
	logoUrl: string
	location: string
	countryName: string
	isVerified: boolean
}

export interface Education {
	id: number
	university: University
	graduationLevel: string
	fieldOfStudy: string
	gpa: number
	gpaMax: number
	startDate: string
	endDate: string
	isCurrent: boolean
	description: string
	displayOrder: number
}

export interface Language {
	id: number
	languageName: string
	level: string
}

export interface Profile {
	id: number
	userId: number
	firstName: string
	lastName: string
	email: string
	profileImageUrl: string | null
	countryName: string
	roles: Role[]
	yearsOfExperience: number
	bio: string
	websiteUrl: string | null
	linkedinUrl: string | null
	githubUrl: string | null
	twitterUrl: string | null
	englishLevel: string
	resumeFilePath: string | null
	howDidYouHearAboutUs: string | null
	status: string | null
	expectedSalary: number
	skills: Skill[]
	workExperiences: WorkExperience[]
	educations: Education[]
	languages: Language[]
	achievements: null
	createdAt: string
	updatedAt: string
}

// --- API functions ---
export const fetchProfile = async (): Promise<Profile> => {
	const { data } = await axiosInstance.get<{ success: boolean; data: Profile }>(
		'/talent/profile'
	)
	return data.data
}

export const updateProfile = async (
	profileData: Partial<Profile>
): Promise<Profile> => {
	const { data } = await axiosInstance.put<{ success: boolean; data: Profile }>(
		'/talent/profile',
		profileData
	)
	return data.data
}
