export enum AppTab {
  KidsPhoto = 'KidsPhoto',
  Restoration = 'Restoration',
  Editor = 'Editor',
  Merger = 'Merger',
}

export interface ImageFile {
  data: string;
  mimeType: string;
}

export interface ImageOptions {
  aspectRatio: string;
  enhanceTo8k: boolean;
}

export interface Style {
  id: string;
  title: string;
  prompt: string;
}
