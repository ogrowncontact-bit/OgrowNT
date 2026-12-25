export interface GuideEntry {
  title: string;
  scene: string;
  inside: string;
  tryThis: string;
  phrase: string;
  action: string;
}

export type GuidePack = Record<string, { high: GuideEntry; low: GuideEntry }>;

export interface PracticalGuideItem extends GuideEntry {
  dimensionKey: string;
}
