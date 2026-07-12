import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import TrustedCompanies from '@/components/landing/TrustedCompanies';
import Features from '@/components/landing/Features';
import Workflow from '@/components/landing/Workflow';
import AnalyticsShowcase from '@/components/landing/AnalyticsShowcase';
import Solutions from '@/components/landing/Solutions';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Features />
      <Workflow />
      <AnalyticsShowcase />
      <Solutions />
    </>
  );
}
