import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import CaseStudy from '@/components/case-study';
export default function Page(){ return <CaseStudy slug="msn-academy-lms"/>; }

export const metadata: Metadata = createPageMetadata({ title: "MSN Academy LMS \u2014 Case Study", description: "Explore the MSN Academy LMS internship project, including documented backend APIs, authentication, payments, examinations, and certificates.", path: "/projects/msn-academy-lms" });
