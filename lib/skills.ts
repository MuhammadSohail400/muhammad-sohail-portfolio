
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export type SkillStatus = 'hands-on' | 'learning';
export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Tools & DevOps'
  | 'AI Engineering';

export interface Skill {
  name: string;
  category: SkillCategory;
  status: SkillStatus;
  logo: string;
  description?: string;
  featured?: boolean;
  tag?: string;
}

export const handsOnSkills: Skill[] = [
  { name: 'JavaScript', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/javascript.svg`, description: 'Core web & async application logic', featured: true, tag: 'Core · Frontend' },
  { name: 'TypeScript', category: 'Backend', status: 'hands-on', logo: `${basePath}/skills/typescript.svg`, description: 'Typed APIs, React UI & Prisma models', featured: true, tag: 'Core · Full-Stack' },
  { name: 'React', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/react.svg`, description: 'Modular component interfaces & state', featured: true, tag: 'Core · UI' },
  { name: 'Next.js', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/next-js.svg`, description: 'ASORA Ecommerce & Job Board builds', featured: true, tag: 'Core · Framework' },
  { name: 'HTML', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/html.svg` },
  { name: 'CSS', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/css.svg` },
  { name: 'Tailwind CSS', category: 'Frontend', status: 'hands-on', logo: `${basePath}/skills/tailwind-css.svg` },
  { name: 'Node.js', category: 'Backend', status: 'hands-on', logo: `${basePath}/skills/node-js.svg` },
  { name: 'Express.js', category: 'Backend', status: 'hands-on', logo: `${basePath}/skills/express-js.svg` },
  { name: 'NestJS', category: 'Backend', status: 'hands-on', logo: `${basePath}/skills/nestjs.svg` },
  { name: 'MongoDB', category: 'Databases', status: 'hands-on', logo: `${basePath}/skills/mongodb.svg` },
  { name: 'PostgreSQL', category: 'Databases', status: 'hands-on', logo: `${basePath}/skills/postgresql.svg` },
  { name: 'Prisma', category: 'Databases', status: 'hands-on', logo: `${basePath}/skills/prisma.svg` },
  { name: 'Redis', category: 'Databases', status: 'hands-on', logo: `${basePath}/skills/redis.svg` },
  { name: 'Git & GitHub', category: 'Tools & DevOps', status: 'hands-on', logo: `${basePath}/skills/git-github.svg` },
];

export const learningSkills: Skill[] = [
  { name: 'Python for AI Engineering', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/python-for-ai-engineering.svg`, description: 'AI workflows & services', featured: true },
  { name: 'LLM Applications', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/llm-applications.svg` },
  { name: 'Retrieval-Augmented Generation (RAG)', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/retrieval-augmented-generation-rag.svg` },
  { name: 'Embeddings', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/embeddings.svg` },
  { name: 'Vector Databases', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/vector-databases.svg` },
  { name: 'Pinecone', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/pinecone.svg` },
  { name: 'AI Agents', category: 'AI Engineering', status: 'learning', logo: `${basePath}/skills/ai-agents.svg` },
];
