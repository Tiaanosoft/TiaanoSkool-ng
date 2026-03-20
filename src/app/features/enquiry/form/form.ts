import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { email, form, FormField, maxLength, min, minLength, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { EnquiryService } from '../../../core/services/enquiry';
import { IEnquiry } from '../../../core/models/IEnquiry';

@Component({
  selector: 'app-form',
  imports: [FormField],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class EnquiryForm {

  private readonly enquiryService = inject(EnquiryService);
  private readonly router = inject(Router);

  //academicYear: string = '20262027';

  // public academicYears = [
  //   { label: 'Select Year', value: 0 },
  //   { label: '2025-2026', value: 1 },
  //   { label: '2026-2027', value: 2 }
  // ];

  enquiryModel = signal<IEnquiry>({
    //enquiryNumber: 0,
    //enquiryDate: '2026-03-01',
    academicYear: 20262027,
    enquiryTypeId: 1,
    leadSourceId: 1,
    communicationModeId: 1,
    studentName: '',
    //admissionNumber: null,
    gender: 0,
    dateOfBirth: '',
    classSoughtId: 0,
    contactName: '',
    mobileIsd: '+91',
    mobileNumber: '',
    emailAddress: '',
    address: '',
    remarks: '',
    //ipAddress: null
  });

  enquiryForm = form(this.enquiryModel, 
    (schemaPath) => {
      required(schemaPath.academicYear, { message: 'Academic Year is required.' });
      required(schemaPath.classSoughtId, { message: 'Class Sought is required.' });
      min(schemaPath.classSoughtId, 1, { message: 'Class Sought is required.' });
      required(schemaPath.studentName, { message: 'Student Name is required.' });
      maxLength(schemaPath.contactName, 50, { message: 'Student Name cannot exceed 50 characters.' });
      required(schemaPath.gender, { message: 'Gender is required.' });
      min(schemaPath.gender, 1, { message: 'Gender is required.' });
      required(schemaPath.dateOfBirth, { message: 'Date of Birth is required.' });
      required(schemaPath.contactName, { message: 'Contact Name is requred.' });
      minLength(schemaPath.contactName, 5, { message: 'Minimum 5 characters required.' });
      maxLength(schemaPath.contactName, 50, { message: 'Contact Name cannot exceed 50 characters.' });
      required(schemaPath.emailAddress, { message: 'Email Address is required.' });
      email(schemaPath.emailAddress, { message: 'Valid Email Address is required.' });
      required(schemaPath.mobileIsd, { message: 'Mobile ISD is required.' });
      required(schemaPath.mobileNumber, { message: 'Mobile is required.' });
      required(schemaPath.address, { message: 'Address is required.' });
      minLength(schemaPath.address, 10, { message: 'Minimum 10 characters required.' });
      maxLength(schemaPath.address, 250, { message: 'Address cannot exceed 250 characters.' });
      required(schemaPath.remarks, { message: 'Remarks is required.' });
      maxLength(schemaPath.remarks, 250, { message: 'Remarks cannot exceed 250 characters.' });
    }
  );

  constructor() {}

  selectAcademicYear(year: string) {
    const numericValue = parseInt(year, 10);
    this.enquiryModel.update(current => ({
      ...current,
      academicYear: numericValue
    }));
  }

  selectClassSought(value: string) {
    const numericValue = parseInt(value, 10);
    this.enquiryModel.update(current => ({
      ...current,
      classSoughtId: numericValue
    }));
  }

  selectGender(value: string) {
    const numericValue = parseInt(value, 10);
    this.enquiryModel.update(current => ({
      ...current,
      gender: numericValue
    }));
  }

  formatDate(date: string | Date): string {
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.enquiryForm().invalid()) {
      console.log('Form invalid');
      return;
    }

    //this.enquiryModel().dateOfBirth = this.formatDate(this.enquiryModel().dateOfBirth);
    
    const formData = this.enquiryModel();
    console.log(formData);
    
    this.saveEnquiry(formData);
  }

  saveEnquiry(formData: any) {
    this.enquiryService.saveEnquiry(formData).subscribe({
      next: (data) => {
        //this.enquiryModel.set(data);
        //this.enquiryService.enquiry.set(data);
        // this.enquiryModel.update(model => ({
        //   ...model,
        //   dateOfBirth: data.dateOfBirth?.toString().split('T')[0] || ''
        // }));
        //console.log('Created successfully:', data);
        this.router.navigate(['/enquiry/details'], {
          queryParams: {
            dateOfBirth: data.dateOfBirth,
            mobileNumber: data.mobileNumber,
            academicYear: data.academicYear
          }
        });
      },
      error: (error: any) => {
        console.log('Error Status: ', error.status);
        console.error('Error Body:', error.error);
      }
    });
  }

}
