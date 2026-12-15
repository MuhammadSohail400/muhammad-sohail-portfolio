import { Stagger, StaggerItem } from '@/components/motion/reveal';

export default function SectionHeading({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <Stagger className="section-heading"><StaggerItem as="span" className="eyebrow"><i/> {eyebrow}</StaggerItem><StaggerItem as="h2">{title}</StaggerItem>{description&&<StaggerItem as="p">{description}</StaggerItem>}</Stagger>}
