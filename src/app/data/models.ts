export type ProjectId = 'prep' | 'swiggy' | 'trends' | 'voxi' | 'forecast' | 'doorbell';

export interface Project {
  id: ProjectId;
  title: string;
  /** A blank line (\n\n) starts a new paragraph. */
  description: string;
  /** Leave empty to hide the line. */
  tools: string;
  /** Pastel tile behind the icon. */
  colour: string;
  /** Optional. The "View code" link shows only when this is filled in. */
  repoUrl?: string;
}

export interface SkillColumn {
  id: string;
  label: string;
  colour: string;
}

export interface Skill {
  name: string;
  /** Ids of the columns where this skill was used. */
  usedIn: string[];
}

export interface Milestone {
  when: string;
  title: string;
  detail: string;
  colour: string;
}

export interface Certificate {
  title: string;
  detail: string;
  /** A smaller copy ending in -700.webp must sit beside this file. */
  image: string;
  /** Pixel size of the image, so the page doesn't jump while it loads. */
  width: number;
  height: number;
  alt: string;
}
