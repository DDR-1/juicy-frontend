import { Calendar, Home as HomeIcon, ShoppingCart, User, Utensils, type LucideIcon } from 'lucide-react-native';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { JuicyColors, JuicyFonts, JuicyRadii } from '@/constants/juicy-theme';

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
}

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'packs', label: 'Packs', icon: Utensils },
  { id: 'cart', label: 'Cart', icon: ShoppingCart },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomTabBar({ active }: { active: string }) {
  return (
    <View style={styles.bar}>
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = id === active;
        return (
          <Pressable
            key={id}
            style={styles.tabBtn}
            onPress={() => {
              if (id !== active) {
                Alert.alert('Coming soon', `${label} is on the way — check back soon.`);
              }
            }}>
            <View style={[styles.tabIcon, isActive && styles.tabIconActive]}>
              <Icon size={20} color={isActive ? JuicyColors.primary : JuicyColors.inkSoft} strokeWidth={isActive ? 2.4 : 2} />
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: JuicyColors.line,
    backgroundColor: JuicyColors.surface,
    paddingTop: 8,
    paddingBottom: 14,
    paddingHorizontal: 6,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIcon: {
    width: 34,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: JuicyRadii.sm,
  },
  tabIconActive: {
    backgroundColor: JuicyColors.accentLight,
  },
  tabLabel: {
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 10,
    color: JuicyColors.inkSoft,
  },
  tabLabelActive: {
    color: JuicyColors.primary,
    fontFamily: JuicyFonts.bodyBold,
  },
});
