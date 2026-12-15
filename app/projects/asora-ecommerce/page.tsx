import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import CaseStudy from '@/components/case-study';
export default function Page(){ return <CaseStudy slug="asora-ecommerce"/>; }

export const metadata: Metadata = createPageMetadata({ title: "ASORA Ecommerce \u2014 Case Study", description: "Explore the ASORA Ecommerce full-stack application, including its Next.js storefront and TypeScript backend architecture.", path: "/projects/asora-ecommerce" });
