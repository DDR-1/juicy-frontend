import { Beef, Egg, Fish, Soup, type LucideIcon } from 'lucide-react-native';

import type { CategoryId } from '@/data/catalog';

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  chicken: Beef,
  fish: Fish,
  eggs: Egg,
  mutton: Beef,
  rtc: Soup,
};
