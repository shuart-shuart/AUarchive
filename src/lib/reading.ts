import { editionDirectory } from './editions';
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
// Only comic sheets are cleared for Pages. Keep draft prose private.
export function reading(): Reading | undefined {
  if (!isEditing && !isPreviewBuild) return;
  const file = editionDirectory + '/reading.json';
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
}
