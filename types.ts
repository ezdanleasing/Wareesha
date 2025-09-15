
export type AppMode = 'enhance' | 'series';

export interface SourceImage {
  base64: string;
  mimeType: string;
}

export interface GeneratedImage {
  id: string;
  base64: string;
  prompt?: string;
}
