export const site = {
  name: 'Muhammad Sohail',
  // Set NEXT_PUBLIC_SITE_URL to the canonical production origin before deployment.
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://muhammadsohail400.github.io/muhammad-sohail-portfolio',
  role: 'Junior AI Engineer | Full-Stack Developer',
  github: 'https://github.com/MuhammadSohail400',
  linkedin: 'https://www.linkedin.com/in/muhammad-sohail-a15a38248',
  email: 'msohailg211@gmail.com', // Replace with your professional email before publishing.
};

export const projects = [
  {
    slug: 'msn-academy-lms', number: '01', category: 'Internship Project · MSN Academy × Novik Edge', title: 'MSN Academy LMS',
    description: 'Backend REST APIs and modular architecture for a learning management system with authentication, local payments, online examinations, and QR certificates.',
    stack: ['REST APIs', 'MongoDB Atlas', 'JWT & RBAC', 'Google OAuth', 'PKR Payments'],
    live: 'https://msn-academy-nine.vercel.app', github: 'https://github.com/MuhammadSohail400/msn-academy',
  },
  {
    slug: 'asora-ecommerce', number: '02', category: 'Full-Stack Application', title: 'ASORA Ecommerce',
    description: 'A modern ecommerce experience pairing a Next.js storefront with a typed Node.js and Express backend powered by PostgreSQL, Prisma, and Redis.',
    stack: ['Next.js', 'Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis'],
    live: 'https://asora-streetwear.netlify.app', github: 'https://github.com/MuhammadSohail400/shopsmart-ecommerce',
  },
  {
    slug: 'university-job-board', number: '03', category: 'University Software Engineering Project', title: 'Job Board',
    description: 'A complete job-board website built using Next.js as part of university Software Engineering coursework, connecting students and employers through structured listings.',
    stack: ['Next.js','tailwindcss','javascript','html','prisma'], live: '', github: 'https://github.com/MuhammadSohail400/job-board-website',
  },
];

