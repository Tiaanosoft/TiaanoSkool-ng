import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EnquiryService } from '../../../core/services/enquiry';
import { IEnquiry } from '../../../core/models/IEnquiry';
import { EnquiryDto } from '../../../core/models/EnquiryDto';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class EnquiryDetails implements OnInit {

  private readonly enquiryService = inject(EnquiryService);
  private route = inject(ActivatedRoute);

  enquiry = signal<EnquiryDto | null>(null);
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    const dob = this.route.snapshot.queryParamMap.get('dateOfBirth') || '';
    const mobile = this.route.snapshot.queryParamMap.get('mobileNumber') || '';
    const year = this.route.snapshot.queryParamMap.get('academicYear') || '';

    if (dob && mobile && year) {
      this.loadEnquiry(year, dob, mobile);
    }
  }

  private async loadEnquiry(year: string, dob: string, mobile: string) {
    try {
      const result = await this.enquiryService.getLatestByStudentInfo(year, dob, mobile);

      if (!result) {
        this.errorMessage.set('No enquiry found for given details');
        this.enquiry.set(null);
        return;
      }

      this.enquiry.set(result);
      this.errorMessage.set(null);

    } catch (err) {
      console.error(err);
      this.errorMessage.set('Something went wrong. Please try again.');
    }
  }

}
