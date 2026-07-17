import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})
export class PaymentFormComponent {
  @Output() submitPayment = new EventEmitter<any>();

  amount = 0;
  currency = 'USD';
  customerEmail = '';
  billingCountry = 'US';
  paymentMethod = 'card';

  onSubmit() {
    this.submitPayment.emit({
      amount: this.amount,
      currency: this.currency,
      customerEmail: this.customerEmail,
      billingCountry: this.billingCountry,
      paymentMethod: this.paymentMethod
    });
  }
}
