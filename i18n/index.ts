import type { Locale } from '@/types';
import { en } from './resources/en';
import { zhCN } from './resources/zh-CN';

export * from './context';

// 翻译资源
export const i18nResources: Record<Locale, Record<string, string>> = {
  en,
  'zh-CN': zhCN,
};

// 导出各个类别的翻译（用于类型检查和IDE自动完成）
export * from './resources/en';
export * from './resources/zh-CN';
