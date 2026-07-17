import { Component } from '@angular/core';
import { PaymentService } from './services/payment.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [PaymentService]
})
export class AppComponent {
  title = 'FraudGuard AI Pay';
  paymentResult: any = null;
  loading = false;
  errorMessage = '';

  constructor(private paymentService: PaymentService) {}

  handleSubmit(formData: any) {
    this.loading = true;
    this.errorMessage = '';
    this.paymentResult = null;

    this.paymentService.submitPayment(formData).subscribe({
      next: result => {
        this.paymentResult = result;
        this.loading = false;
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Unable to submit payment';
        this.loading = false;
      }
    });
  }
}
