/**
 * Photos below the text of the heritage trips page, in rows. Files are in public/photos/heritage/ in two sizes
 * (-720 and -1200, longest side in px). Descriptions are in messages/<language>.json under "heritageGallery".
 */
export const heritageRows = [
  [{ id: 'church-group', w: 904, h: 1200 }, { id: 'stone-steps', w: 900, h: 1200 }, { id: 'garden-group', w: 1200, h: 904 }],
  [{ id: 'lalibela', w: 1200, h: 675 }, { id: 'ethiopia-wall', w: 1200, h: 900 }],
  [{ id: 'painted-church', w: 960, h: 1200 }, { id: 'dorze-house', w: 900, h: 1200 }, { id: 'harari-home', w: 1200, h: 900 }],
  [{ id: 'garden-visit', w: 768, h: 1024 }, { id: 'africa-wall', w: 1200, h: 900 }, { id: 'family-circle', w: 1200, h: 675 }],
] as const;
