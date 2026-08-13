import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle2, Plus } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CATEGORY_ICONS } from '@/constants/category-icons';
import { JuicyColors, JuicyFonts, JuicyRadii, JuicyShadow } from '@/constants/juicy-theme';
import type { Product } from '@/data/catalog';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const Icon = CATEGORY_ICONS[product.cat];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <LinearGradient
        colors={product.colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.image}>
        <Icon size={40} color="rgba(255,255,255,0.95)" strokeWidth={1.6} />
        <View style={styles.stamp}>
          <CheckCircle2 size={16} color={JuicyColors.primary} fill={JuicyColors.white} />
        </View>
      </LinearGradient>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <View style={styles.row}>
        <Text style={styles.price}>
          ₹{product.price}
          <Text style={styles.unit}>/{product.unit}</Text>
        </Text>
        <View style={styles.addBtn}>
          <Plus size={14} color={JuicyColors.primaryDark} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: JuicyColors.surface,
    borderWidth: 1,
    borderColor: JuicyColors.line,
    borderRadius: JuicyRadii.xl,
    overflow: 'hidden',
    ...JuicyShadow.sm,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  image: {
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stamp: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  name: {
    fontFamily: JuicyFonts.bodySemiBold,
    fontSize: 12.5,
    color: JuicyColors.ink,
    lineHeight: 16,
    minHeight: 32,
    paddingHorizontal: 10,
    paddingTop: 9,
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  price: {
    fontFamily: JuicyFonts.monoSemiBold,
    fontSize: 13,
    color: JuicyColors.ink,
  },
  unit: {
    fontFamily: JuicyFonts.bodyMedium,
    color: JuicyColors.inkSoft,
    fontSize: 10.5,
  },
  addBtn: {
    width: 24,
    height: 24,
    borderRadius: JuicyRadii.sm,
    backgroundColor: JuicyColors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
