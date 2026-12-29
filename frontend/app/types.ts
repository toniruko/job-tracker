export type ApplicationStatus = "SAVED" | "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED" | "GHOSTED";

export type JobApplication = {
    id: number;
    company: string;
    position: string;
    jobUrl: string | null;
    notes: string | null;
    bookmarked: boolean;
    status: ApplicationStatus;
    dateApplied: string | null;
    lastResponseDate: string | null;
};