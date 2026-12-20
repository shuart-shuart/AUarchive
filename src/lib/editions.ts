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
// Pages uses only approved derivatives. Local proofs require an explicit opt-in.
export const editionDirectory =
  process.env.AU_LOCAL_REVIEW === 'true' ? '.private' : 'approved/editions';
export function proofs(): Proofs | undefined {
  if (!isEditing && !isPreviewBuild) return;
  const file = editionDirectory + '/editions.json';
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
}
