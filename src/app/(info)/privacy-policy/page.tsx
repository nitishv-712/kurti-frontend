import { Metadata } from 'next';
import PrivacyPolicyContent from './PrivacyPolicyContent';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'Kurti Pajama privacy policy — how we collect, use, and protect your information.' };

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
