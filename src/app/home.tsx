import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  Bell,
  ChevronRight,
  Clock,
  Flame,
  Repeat,
  Search,
  Sparkles,
} from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabBar } from '@/components/juicy/bottom-tab-bar';
import { CategoryChips } from '@/components/juicy/category-chips';
import { ProductCard } from '@/components/juicy/product-card';
import { JuicyColors, JuicyFonts, JuicyRadii, JuicyShadow } from '@/constants/juicy-theme';
import { useAuth } from '@/context/auth-context';
import type { Category, CategoryId, Product } from '@/data/catalog';
import { PROTEIN_GOAL, PROTEIN_TODAY } from '@/data/catalog';
import { getHomeData } from '@/services/mock-api';

function comingSoon(feature: string) {
  Alert.alert('Coming soon', `${feature} is on the way — check back soon.`);
}

export default function HomeScreen() {
  const { user, isAuthed, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [catFilter, setCatFilter] = useState<CategoryId>('chicken');

  useEffect(() => {
    if (!isAuthed) {
      router.replace('/');
    }
  }, [isAuthed]);

  useEffect(() => {
    let cancelled = false;
    getHomeData().then((data) => {
      if (cancelled) return;
      setCategories(data.categories);
      setProducts(data.products);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleProducts = useMemo(
    () => products.filter((p) => p.cat === catFilter),
    [products, catFilter]
  );

  const activeCategoryLabel = categories.find((c) => c.id === catFilter)?.label ?? '';

  if (!isAuthed) return null;

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <ActivityIndicator color={JuicyColors.primary} size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={visibleProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.scroll}
        ListHeaderComponent={
          <>
            <View style={styles.topbar}>
              <View>
                <Text style={styles.eyebrow}>Good morning</Text>
                <Text style={styles.h1}>{user?.name || 'there'}</Text>
              </View>
              <Pressable style={styles.iconBtn} onPress={() => comingSoon('Notifications')}>
                <Bell size={19} color={JuicyColors.ink} />
              </Pressable>
            </View>

            <Pressable style={styles.deliveryBanner} onPress={() => comingSoon('Delivery details')}>
              <Clock size={16} color={JuicyColors.white} />
              <Text style={styles.deliveryText}>
                Today&apos;s delivery arrives <Text style={styles.bold}>7 – 10 AM</Text>
              </Text>
              <ChevronRight size={16} color={JuicyColors.white} />
            </Pressable>

            <Pressable style={styles.searchBar} onPress={() => comingSoon('Search')}>
              <Search size={16} color={JuicyColors.inkSoft} />
              <Text style={styles.searchPlaceholder}>Search fresh chicken, fish, eggs…</Text>
            </Pressable>

            <CategoryChips categories={categories} active={catFilter} onSelect={setCatFilter} />

            <View style={styles.quickRow}>
              <Pressable style={styles.quickCard} onPress={() => comingSoon('Repeat last order')}>
                <Repeat size={17} color={JuicyColors.primaryDark} />
                <Text style={styles.quickCardText}>Repeat Last Order</Text>
              </Pressable>
              <Pressable style={styles.proteinCardWrap} onPress={() => comingSoon('Profile')}>
                <LinearGradient
                  colors={['#0D7A4A', '#0A5F3A']}
                  style={styles.proteinCard}>
                  <View style={styles.proteinTop}>
                    <Flame size={15} color="#CFE6D9" />
                    <Text style={styles.proteinTopText}>Protein today</Text>
                  </View>
                  <Text style={styles.proteinValue}>
                    {PROTEIN_TODAY}g <Text style={styles.proteinGoal}>/ {PROTEIN_GOAL}g</Text>
                  </Text>
                  <View style={styles.proteinBar}>
                    <View
                      style={[
                        styles.proteinBarFill,
                        { width: `${Math.min((PROTEIN_TODAY / PROTEIN_GOAL) * 100, 100)}%` },
                      ]}
                    />
                  </View>
                </LinearGradient>
              </Pressable>
            </View>

            <Pressable
              style={styles.rteBannerWrap}
              onPress={() => comingSoon('Ready-to-Eat Protein Chicken')}>
              <LinearGradient colors={['#3A2414', '#6B3416']} style={styles.rteBanner}>
                <View style={styles.rteText}>
                  <Text style={styles.rteEyebrow}>NEW · READY TO EAT</Text>
                  <Text style={styles.rteTitle}>Ready-to-Eat Protein Chicken</Text>
                  <Text style={styles.rteSub}>
                    Pre-cooked, high-protein, heat &amp; eat · ₹129/pack
                  </Text>
                  <View style={styles.rteCta}>
                    <Repeat size={12} color={JuicyColors.secondary} />
                    <Text style={styles.rteCtaText}>Available as a monthly subscription</Text>
                  </View>
                </View>
                <View style={styles.rteIcon}>
                  <Flame size={22} color={JuicyColors.white} />
                </View>
              </LinearGradient>
            </Pressable>

            <Pressable style={styles.bannerWrap} onPress={() => comingSoon('Pack builder')}>
              <LinearGradient colors={['#0F4A2E', '#0D7A4A']} style={styles.banner}>
                <View style={styles.bannerTextWrap}>
                  <Text style={styles.bannerEyebrow}>PERSONALIZE IN 20 SECONDS</Text>
                  <Text style={styles.bannerTitle}>
                    Make your own pack — answer a few quick questions
                  </Text>
                </View>
                <Sparkles size={26} color={JuicyColors.white} />
              </LinearGradient>
            </Pressable>

            <View style={styles.sectionHead}>
              <Text style={styles.sectionHeadText}>{activeCategoryLabel}</Text>
              <Pressable onPress={() => comingSoon('Full catalog')}>
                <Text style={styles.link}>See all</Text>
              </Pressable>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard
              product={item}
              onPress={() =>
                Alert.alert(item.name, `₹${item.price} / ${item.unit}\n\n${item.fresh}\n\nProduct details are coming soon.`)
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products in this category yet.</Text>
        }
        ListFooterComponent={
          <Pressable style={styles.signOutLink} onPress={() => { logout(); router.replace('/'); }}>
            <Text style={styles.signOutText}>Sign out</Text>
          </Pressable>
        }
      />
      <BottomTabBar active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: JuicyColors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    backgroundColor: JuicyColors.bg,
  },
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 24,
  },
  gridRow: {
    gap: 12,
  },
  gridItem: {
    flex: 1,
    marginBottom: 12,
  },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  eyebrow: {
    fontFamily: JuicyFonts.body,
    fontSize: 12,
    color: JuicyColors.inkSoft,
  },
  h1: {
    fontFamily: JuicyFonts.display,
    fontSize: 23,
    color: JuicyColors.ink,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: JuicyRadii.md,
    borderWidth: 1,
    borderColor: JuicyColors.line,
    backgroundColor: JuicyColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...JuicyShadow.sm,
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: JuicyColors.primary,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: JuicyRadii.lg,
    marginVertical: 8,
  },
  deliveryText: {
    flex: 1,
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 12.5,
    color: JuicyColors.white,
  },
  bold: {
    fontFamily: JuicyFonts.monoSemiBold,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: JuicyColors.surface,
    borderWidth: 1,
    borderColor: JuicyColors.line,
    borderRadius: JuicyRadii.lg,
    paddingVertical: 11,
    paddingHorizontal: 13,
    marginBottom: 12,
    ...JuicyShadow.sm,
  },
  searchPlaceholder: {
    fontFamily: JuicyFonts.body,
    fontSize: 13,
    color: JuicyColors.inkSoft,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  quickCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: JuicyColors.accentLight,
    borderRadius: JuicyRadii.lg,
    padding: 12,
    ...JuicyShadow.sm,
  },
  quickCardText: {
    fontFamily: JuicyFonts.bodySemiBold,
    fontSize: 12,
    color: JuicyColors.primaryDark,
  },
  proteinCardWrap: {
    flex: 1,
    borderRadius: JuicyRadii.lg,
    ...JuicyShadow.btn,
  },
  proteinCard: {
    borderRadius: JuicyRadii.lg,
    padding: 12,
    gap: 6,
  },
  proteinTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  proteinTopText: {
    fontFamily: JuicyFonts.bodySemiBold,
    fontSize: 10.5,
    color: '#CFE6D9',
  },
  proteinValue: {
    fontFamily: JuicyFonts.monoSemiBold,
    fontSize: 15,
    color: JuicyColors.white,
  },
  proteinGoal: {
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 11,
    color: '#CFE6D9',
  },
  proteinBar: {
    height: 4,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
  },
  proteinBarFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: JuicyColors.secondary,
  },
  rteBannerWrap: {
    marginBottom: 14,
    borderRadius: JuicyRadii.xxl,
    ...JuicyShadow.md,
  },
  rteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderRadius: JuicyRadii.xxl,
    padding: 16,
  },
  rteText: {
    flex: 1,
  },
  rteEyebrow: {
    fontFamily: JuicyFonts.bodyBold,
    fontSize: 10.5,
    letterSpacing: 1,
    color: JuicyColors.secondary,
    marginBottom: 5,
  },
  rteTitle: {
    fontFamily: JuicyFonts.display,
    fontSize: 15,
    color: JuicyColors.white,
    marginBottom: 4,
  },
  rteSub: {
    fontFamily: JuicyFonts.body,
    fontSize: 11.5,
    color: '#F0DCC9',
    marginBottom: 6,
  },
  rteCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  rteCtaText: {
    fontFamily: JuicyFonts.bodyBold,
    fontSize: 10.5,
    color: JuicyColors.secondary,
  },
  rteIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerWrap: {
    marginBottom: 16,
    borderRadius: JuicyRadii.xxl,
    ...JuicyShadow.md,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: JuicyRadii.xxl,
    padding: 17,
  },
  bannerTextWrap: {
    flex: 1,
    paddingRight: 10,
  },
  bannerEyebrow: {
    fontFamily: JuicyFonts.bodyBold,
    fontSize: 10.5,
    letterSpacing: 1,
    color: JuicyColors.secondary,
    marginBottom: 5,
  },
  bannerTitle: {
    fontFamily: JuicyFonts.displaySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: JuicyColors.white,
    maxWidth: 220,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  sectionHeadText: {
    fontFamily: JuicyFonts.displaySemiBold,
    fontSize: 15,
    color: JuicyColors.ink,
  },
  link: {
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 12,
    color: JuicyColors.primary,
  },
  emptyText: {
    fontFamily: JuicyFonts.body,
    fontSize: 13,
    color: JuicyColors.inkSoft,
    textAlign: 'center',
    paddingVertical: 40,
  },
  signOutLink: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  signOutText: {
    fontFamily: JuicyFonts.bodyMedium,
    fontSize: 12,
    color: JuicyColors.inkSoft,
    textDecorationLine: 'underline',
  },
});
