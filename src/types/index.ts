export interface EventService {
    id: string
    title: string
    slug: string
    shortDescription: string
    fullDescription: string
    features: string[]
    imageUrl: string
    availability: boolean
    }

    export interface ConsultationFormData {
    fullName: string
    email: string
    phone: string
    eventType: string
    eventDate: string
    Location: string
    selectedServices: string[]
    message: string
    }