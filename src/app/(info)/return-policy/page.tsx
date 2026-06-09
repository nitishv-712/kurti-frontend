import { Metadata } from 'next';
import ReturnPolicyContent from './ReturnPolicyContent';

export const metadata: Metadata = { title: 'Return & Refund Policy', description: 'Easy returns and refunds at Kurti Pajama. 7-day hassle-free return policy.' };

export default function ReturnPolicyPage() {
  return <ReturnPolicyContent />;
}
