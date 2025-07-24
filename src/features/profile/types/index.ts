export interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    dateOfBirth: Date | null;
    gender: string;
    age: string;
    maritalStatus: string;
    languages: string[];
    specializations: string[];
    videoSessions: boolean | null;
    atClinic: boolean | null;
    clinicAddress: string | null;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    bio: string;
}

export interface FormDataExperienc {
    designation: string;
    hospitalName: string;
    location: string;

    currentlyWorking: boolean;
    startDate: {
        month: string;
        year: string;
    };
    endDate?: {
        month: string;
        year: string;
    };
}
export interface FormDataAwards {
    awardName: string;
    associatedWith: string;
    issuer: string;
    date: string;
    description: string;
    issueDate: {
        month: string;
        year: string;
    };
}
