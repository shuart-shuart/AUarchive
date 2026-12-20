import { existsSync, readFileSync } from 'node:fs';
import { isEditing, isPreviewBuild } from './records';

export const widths = [640, 1280, 2000];
export interface Plate {
  w: number;
  h: number;
  caption: string;
  credit: string;
  alt: string;
}
export interface Edition {
  layout: 'paper' | 'forest' | 'truck';
  code: string;
  title: string;
  years: string;
  role: string;
  lead: string;
  marginalia: string;
  text: string[];
  headings: string[];
  photos: string[];
  source?: string;
}
interface Proofs {
  images: Record<string, Plate>;
  editions: Record<string, Edition>;
}
// Source files and proof derivatives are never part of public/ or the client bundle.
export function proofs(): Proofs | undefined {
  if (process.env.AU_LOCAL_REVIEW !== 'true' || !(isEditing || isPreviewBuild))
    return;
  const file = '.private/editions.json';
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
}
