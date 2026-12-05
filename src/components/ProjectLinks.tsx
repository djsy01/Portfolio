import { ExternalLink } from "lucide-react";

import type { PublicProjectLinks } from '@/types/project';

interface ProjectLinksProps {
  links: PublicProjectLinks;
  rowClassName: string;
  linkClassName: string;
  onOpenSite: (url: string) => void;
}

export function ProjectLinks({ links: { github, site, related }, rowClassName, linkClassName, onOpenSite }: ProjectLinksProps) {
  if (!github && !site && !related?.length) return null;

  return (
    <div className={rowClassName}>
      {github && (
        <a href={github} target="_blank" rel="noreferrer" className={linkClassName}>
          <ExternalLink size={16} aria-hidden="true" />
          GitHub
        </a>
      )}
      {site && (
        <button type="button" className={linkClassName} onClick={() => onOpenSite(site)}>
          <ExternalLink size={16} aria-hidden="true" />
          Live Site
        </button>
      )}
      {related?.map(({ label, url }) => (
        <a key={url} href={url} target="_blank" rel="noreferrer" className={linkClassName}>
          <ExternalLink size={16} aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}
