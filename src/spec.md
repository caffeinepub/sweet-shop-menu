# Specification

## Summary
**Goal:** Add payment options (Bank Transfer, GPay, UPI) to the checkout page with payment method selection and display payment instructions after order confirmation.

**Planned changes:**
- Add payment method selection to checkout page with three options: Bank Transfer, GPay, and UPI
- Create payment components for each method: bank account details with copy functionality, GPay QR code display, and UPI payment link generation
- Update Order data type in backend to include paymentMethod and paymentStatus fields
- Modify checkout submission to store selected payment method with 'pending' status
- Display payment-specific instructions on order confirmation page based on selected method
- Create migration file to add default payment fields to existing orders

**User-visible outcome:** Users can select their preferred payment method (Bank Transfer, GPay, or UPI) during checkout and receive payment instructions with relevant details (bank account info, GPay QR code, or UPI payment link) on the order confirmation page.
