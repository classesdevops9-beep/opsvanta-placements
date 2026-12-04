import { redirect } from 'next/navigation'

// Payments not yet enabled — redirect to home
export default function PaymentPage() {
  redirect('/')
}
