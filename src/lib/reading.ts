import { existsSync, readFileSync } from 'node:fs';
import { isEditing, isPreviewBuild } from './records';
interface Reading {
  prose: string[];
  comics: {
    alt: string;
    caption: string;
    text: string;
    width: number;
    height: number;
  }[];
}
// Local review material is opt-in. Never import these files into a client bundle.
export function reading(): Reading | undefined {
  if (!(
    isEditing ||
    (isPreviewBuild && process.env.AU_LOCAL_REVIEW === 'true')
  ))
    return;
  const file = '.private/reading.json';
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
}
