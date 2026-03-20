import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EnquiryForm } from './features/enquiry/form/form';
import { EnquiryDetails } from './features/enquiry/details/details';
import { EnquiryStatus } from './features/enquiry/status/status';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'enquiry', component: EnquiryForm },
    { path: 'enquiry/status', component: EnquiryStatus },
    { path: 'enquiry/details', component: EnquiryDetails },
];
