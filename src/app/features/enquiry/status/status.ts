import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EnquirySearch } from '../../../core/models/EnquirySearch';

@Component({
  selector: 'app-status',
  imports: [FormsModule],
  templateUrl: './status.html',
  styleUrl: './status.css',
})
export class EnquiryStatus implements OnInit {

  private router = inject(Router);

  year: string = '20262027';
  dob: string = '';
  mobile: string = '';

  today = new Date().toISOString().split('T')[0];
  submitted = false;

  ngOnInit(): void {}

  onSubmit() {
    this.submitted = true;
    console.log(`Form submitted: ${this.year} ${this.dob} ${this.mobile}`);
    this.goToEnquiryDetails();
  }

  goToEnquiryDetails() {
    this.router.navigate(['/enquiry/details'], {
      queryParams: {
        academicYear: this.year,
        dateOfBirth: this.dob,     // 'yyyy-MM-dd'
        mobileNumber: this.mobile,
      }
    });
  }

}
