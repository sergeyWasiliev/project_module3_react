export interface BillLine {
  label: string
  amount: string
  isDiscount?: boolean
}

export const BILL_DETAILS_LINES: BillLine[] = [
  { label: 'Base Ticket Fare', amount: '₹1000.00' },
  { label: 'Paneer Tikka Rice Bowl - Mini', amount: '₹180.00' },
  { label: 'Extra Baggage', amount: '₹500.00' },
  { label: 'CGST & SGST', amount: '₹500.00' },
  { label: 'Discount', amount: '-₹436.00', isDiscount: true },
]

export const BILL_TOTAL = '₹1744.00'