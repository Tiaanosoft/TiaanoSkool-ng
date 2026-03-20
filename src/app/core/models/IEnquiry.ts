import { EGender } from "../enums/EGender";

export interface IEnquiry {
    //enquiryNumber: number;
    //enquiryDate: Date | string;
    academicYear: number;
    enquiryTypeId: number;
    leadSourceId: number;
    communicationModeId: number;
    studentName: string;
    //admissionNumber?: number | null;
    gender: number;
    dateOfBirth: Date | string;
    classSoughtId: number;
    contactName: string;
    mobileIsd: string;
    mobileNumber: string;
    emailAddress: string;
    address: string;
    remarks: string;
    //ipAddress?: string | null;
}