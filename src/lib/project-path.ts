// Keep collection IDs stable for documentation, credits and marker geometry.
const slugs = new Map([
  ['entrance-xuzhen', 'entrance'],
  ['artists-proof', 'AP60'],
  ['on-paper', 'onpaper'],
  ['forest-institute', 'TFI'],
  ['dingdongbeep', 'dingdongbeep'],
]);

export function projectSlug(id: string) {
  return slugs.get(id) ?? id;
}

export function projectPath(id: string) {
  return 'projects/' + projectSlug(id) + '/';
}

export function projectRoutes(id: string) {
  return [...new Set([projectSlug(id), id])];
}
