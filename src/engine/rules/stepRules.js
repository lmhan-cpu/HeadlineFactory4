import { gameConfig } from '../../config/gameConfig.js';

export const stepRules = [
  { id: 'collect', label: 'Collect', requirement: `收藏至少 ${gameConfig.minCollectedMaterials} 則素材` },
  { id: 'edit', label: 'Edit', requirement: `置入 ${gameConfig.minSelectedMaterials} 則素材` },
  { id: 'image', label: 'Image', requirement: '選擇頭版封面圖片' },
  { id: 'headline', label: 'Headline', requirement: '選擇主標題框架' },
  { id: 'publish', label: 'Publish', requirement: '完成利益與演算法決策' },
];
