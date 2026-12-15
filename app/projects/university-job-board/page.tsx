import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import CaseStudy from '@/components/case-study';
export default function Page(){ return <CaseStudy slug="university-job-board"/>; }

export const metadata: Metadata = createPageMetadata({ title: "University Job Board \u2014 Case Study", description: "Explore a Next.js job-board website built as a university Software Engineering coursework project.", path: "/projects/university-job-board" });
