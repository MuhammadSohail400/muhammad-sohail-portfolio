import Image from 'next/image';

export default function ProjectPreview({ kind, compact = false }: { kind: 'msn' | 'asora' | 'jobs'; compact?: boolean }) {
  const src = kind === 'msn'
    ? '/projects/msn-academy-lms.png'
    : kind === 'asora'
      ? '/projects/asora-ecommerce.png'
      : '/projects/university-job-board.png';
  const alt = kind === 'msn'
    ? 'MSN Academy LMS project screenshot'
    : kind === 'asora'
      ? 'ASORA Ecommerce project screenshot'
      : 'University Job Board project screenshot';

  return (
    <div className={`product-preview project-screenshot${compact ? ' preview-compact' : ''}`} role="img" aria-label={alt}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 55vw"
        priority={compact === false}
        className="project-screenshot-image"
      />
    </div>
  );
}
