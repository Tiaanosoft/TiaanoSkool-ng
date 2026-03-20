export interface EnquiryDto {
    enquiryNumber: number;
    enquiryDate: Date | string;
    academicYear: number;
    enquiryTypeId: number;
    leadSourceId: number;
    communicationModeId: number;
    studentName: string;
    gender: number;
    dateOfBirth: Date | string;
    classSoughtId: number;
    contactName: string;
    mobileIsd: string;
    mobileNumber: string;
    emailAddress: string;
    address: string;
    remarks: string;

    followups?: any[]; // adjust type
    prospective?: any; // adjust type
}