import { readFileSync } from 'node:fs';
import { showDrafts } from './records';

export interface StoryPhoto {
  file: string;
  ref: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
}
export interface ProjectStory {
  lead: StoryPhoto;
  opening: string;
  intro: string;
  chapters: { title: string; paragraphs: string[]; photos: StoryPhoto[] }[];
  sources: string[];
}

// Cleared for the public review site only. Never emit these assets in production.
export const stories: Record<string, ProjectStory> = showDrafts
  ? JSON.parse(readFileSync('approved/stories/stories.json', 'utf8'))
  : {};
