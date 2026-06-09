import { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = { title: 'About Us', description: 'Discover the story behind Kurti Pajama — premium Indian ethnic fashion reimagined for the modern woman.' };

export default function AboutPage() { return <AboutContent />; }
