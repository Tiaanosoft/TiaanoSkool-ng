import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IEnquiry } from '../models/IEnquiry';
import { firstValueFrom } from 'rxjs';
import { EnquiryDto } from '../models/EnquiryDto';

@Injectable({
  providedIn: 'root',
})
export class EnquiryService {
  
  private readonly apiUrl: string = `${environment.apiUrl}/enquiries`;
  private http = inject(HttpClient);

  // To get data from enquiry/form and pass to details
  //enquiry = signal<IEnquiry | null>(null);

  async getLatestByStudentInfo(
    academicYear: string, 
    dateOfBirth: string, 
    mobileNumber: string) {

    let params = new HttpParams()
      .set('AcademicYear', academicYear)
      .set('DateOfBirth', dateOfBirth)
      .set('MobileNumber', mobileNumber); // send yyyy-MM-dd format
    
    try {
      return await firstValueFrom(this.http.get<EnquiryDto>(`${this.apiUrl}/latest-pending`, { params }));
    } catch (err: any) {
      if (err.status === 404) {
        return null;
      }
      throw err;
    }
  }

  getEnquiryById(id: number) {
    return this.http.get<IEnquiry>(`${this.apiUrl}/${id}`);
  }

  saveEnquiry(data: IEnquiry) {
    return this.http.post<IEnquiry>(this.apiUrl, data);
  }

}
