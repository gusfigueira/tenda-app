import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Pressable,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bell,
  CaretDown,
  CaretRight,
  Star,
  MopedFront,
  Gift,
  HouseSimple,
  MagnifyingGlass,
  Scroll,
  User,
} from 'phosphor-react-native';
import { colors, palette } from '../tokens/colors';
import { typeScale } from '../tokens/typography';
import { space } from '../tokens/spacing';
import type {
  Restaurant as DBRestaurant,
  Banner as DBBanner,
  Category as DBCategory,
  FeaturedItemWithRestaurant,
} from '../lib/database.types';
import { useRestaurants } from '../lib/hooks/useRestaurants';
import { useBanners } from '../lib/hooks/useBanners';
import { useCategories } from '../lib/hooks/useCategories';
import { useFeaturedItems } from '../lib/hooks/useFeaturedItems';

// ─── Local display types ───────────────────────────────────────────────────────

type PromoItem = {
  id: string;
  name: string;
  rating: string;
  delivery: string;
  deliveryFree?: boolean;
  price: string;
  discount: string;
  bg: string;
  image_url: string | null;
};

type Restaurant = {
  id: string;
  name: string;
  rating: string;
  time: string;
  delivery: string;
  deliveryFree?: boolean;
  discount?: string;
  bg: string;
  logo_url: string | null;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function DiscountChip({ label }: { label: string }) {
  return (
    <View style={styles.discountChip}>
      <Gift size={12} color={palette.blue700} />
      <Text style={styles.discountChipText}>{label}</Text>
    </View>
  );
}

function DeliveryBadge({ text, free }: { text: string; free?: boolean }) {
  return (
    <View style={styles.inlineRow}>
      <MopedFront size={12} color={free ? palette.green700 : palette.gray600} />
      <Text style={[styles.metaText, free && styles.metaGreen]}>{text}</Text>
    </View>
  );
}

function FoodCard({ item }: { item: PromoItem }) {
  return (
    <View style={styles.foodCard}>
      {item.image_url
        ? <Image source={{ uri: item.image_url }} style={styles.foodCardImage} resizeMode="cover" />
        : <View style={[styles.foodCardImage, { backgroundColor: item.bg }]} />
      }
      <Text style={styles.foodCardName} numberOfLines={1}>{item.name}</Text>
      <View style={styles.metaRow}>
        <View style={styles.inlineRow}>
          <Star size={12} color="#F59E0B" weight="fill" />
          <Text style={styles.metaText}>{item.rating}</Text>
        </View>
        <Text style={styles.metaDot}>•</Text>
        <DeliveryBadge text={item.delivery} free={item.deliveryFree} />
      </View>
      <View style={styles.priceRow}>
        <Text style={styles.priceText}>{item.price}</Text>
        <Text style={styles.discountText}>{item.discount}</Text>
      </View>
    </View>
  );
}

function RestaurantRow({ item }: { item: Restaurant }) {
  return (
    <Pressable style={styles.restaurantRow}>
      <View style={styles.restaurantLeft}>
        {item.logo_url
          ? <Image source={{ uri: item.logo_url }} style={styles.restaurantImage} resizeMode="cover" />
          : <View style={[styles.restaurantImage, { backgroundColor: item.bg }]} />
        }
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName} numberOfLines={1}>{item.name}</Text>
          <View style={styles.metaRow}>
            <View style={styles.inlineRow}>
              <Star size={12} color="#F59E0B" weight="fill" />
              <Text style={styles.metaText}>{item.rating}</Text>
            </View>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{item.time}</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={[styles.metaText, item.deliveryFree && styles.metaGreen, item.deliveryFree && styles.metaMedium]}>
              {item.delivery}
            </Text>
          </View>
          {item.discount && <DiscountChip label={item.discount} />}
        </View>
      </View>
      <CaretRight size={18} color={palette.gray400} />
    </Pressable>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { restaurants, loading: restaurantsLoading } = useRestaurants();
  const { banners, loading: bannersLoading } = useBanners();
  const { categories, loading: categoriesLoading } = useCategories();
  const { items, loading: itemsLoading } = useFeaturedItems();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.secondary} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>

        {/* Header — mesma cor do background */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerGreeting}>Olá, Kauana</Text>
            <Pressable style={styles.inlineRow}>
              <Text style={styles.addressText}>Av. dos Imigrantes, 465</Text>
              <CaretDown size={16} color={palette.gray600} />
            </Pressable>
          </View>
          <Pressable style={styles.bellButton} accessibilityLabel="Notificações">
            <Bell size={24} color={palette.gray900} />
          </Pressable>
        </View>

        {/* Conteúdo scrollável */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Bloco 1: título + categorias + banner */}
          <View style={styles.block1}>
            <Text style={styles.pageTitle}>O que vamos pedir hoje?</Text>

            {categoriesLoading ? (
              <View style={[styles.loadingContainer, { paddingVertical: space.stackMd }]}>
                <ActivityIndicator />
              </View>
            ) : categories.length === 0 ? (
              <Text style={styles.emptyText}>Nenhum item disponível</Text>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesRow}
              >
                {categories.map((cat: DBCategory) => (
                  <Pressable key={cat.id} style={styles.categoryChip}>
                    {cat.icon_url
                      ? <Image
                          source={{ uri: cat.icon_url }}
                          style={styles.categoryIcon}
                          resizeMode="contain"
                          onError={(e) => console.log('[categoryIcon] erro ao carregar', cat.icon_url, e.nativeEvent)}
                        />
                      : <View style={styles.categoryIconPlaceholder} />
                    }
                    <Text style={styles.categoryLabel}>{cat.name}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            )}

            {bannersLoading ? (
              <View style={[styles.promoBanner, styles.loadingContainer]}>
                <ActivityIndicator color={palette.white} />
              </View>
            ) : banners.length === 0 ? (
              <View style={[styles.promoBanner, styles.loadingContainer]}>
                <Text style={[styles.emptyText, { color: colors.text.inverse }]}>Nenhum item disponível</Text>
              </View>
            ) : (
              <View style={styles.promoBanner}>
                <View style={styles.bannerCircle} />
                <Text style={styles.bannerText}>{banners[0].title}</Text>
                {banners[0].image_url
                  ? <Image source={{ uri: banners[0].image_url }} style={styles.bannerImageSlot} resizeMode="cover" />
                  : <View style={styles.bannerImageSlot} />
                }
                <View style={styles.pageDots}>
                  {banners.map((b: DBBanner, i: number) => (
                    <View key={b.id} style={[styles.dot, i === 0 ? styles.dotActive : styles.dotInactive]} />
                  ))}
                </View>
              </View>
            )}
          </View>

          {/* Bloco 2: promoções */}
          <View style={styles.block}>
            <Text style={styles.sectionTitle}>Promoções em destaque</Text>
            {itemsLoading ? (
              <View style={[styles.loadingContainer, { paddingVertical: space.stackLg }]}>
                <ActivityIndicator />
              </View>
            ) : items.length === 0 ? (
              <Text style={styles.emptyText}>Nenhum item disponível</Text>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.foodCardsRow}
              >
                {items.map((item: FeaturedItemWithRestaurant) => (
                  <FoodCard
                    key={item.id}
                    item={{
                      id: item.id,
                      name: item.name,
                      rating: item.rating != null ? item.rating.toFixed(1).replace('.', ',') : '—',
                      delivery: item.delivery_fee == null || item.delivery_fee === 0
                        ? 'Grátis'
                        : `R$${item.delivery_fee}`,
                      deliveryFree: item.delivery_fee == null || item.delivery_fee === 0,
                      price: `R$ ${item.price.toFixed(2).replace('.', ',')}`,
                      discount: item.discount_label ?? '',
                      bg: '#E8A87C',
                      image_url: item.image_url,
                    }}
                  />
                ))}
              </ScrollView>
            )}
          </View>

          {/* Bloco 3: restaurantes */}
          <View style={styles.block}>
            <Text style={styles.sectionTitle}>Restaurantes</Text>
            {restaurantsLoading ? (
              <View style={[styles.loadingContainer, { paddingVertical: space.stackLg }]}>
                <ActivityIndicator />
              </View>
            ) : restaurants.length === 0 ? (
              <Text style={styles.emptyText}>Nenhum item disponível</Text>
            ) : (
              restaurants.map((r: DBRestaurant) => (
                <RestaurantRow
                  key={r.id}
                  item={{
                    id: r.id,
                    name: r.name,
                    rating: r.rating != null ? r.rating.toFixed(1).replace('.', ',') : '—',
                    time: r.delivery_time_min != null && r.delivery_time_max != null
                      ? `${r.delivery_time_min}-${r.delivery_time_max} min`
                      : '—',
                    delivery: r.delivery_fee == null || r.delivery_fee === 0
                      ? 'Grátis'
                      : `R$ ${r.delivery_fee.toFixed(2).replace('.', ',')}`,
                    deliveryFree: r.delivery_fee == null || r.delivery_fee === 0,
                    discount: r.discount_label ?? undefined,
                    bg: '#E8A87C',
                    logo_url: r.logo_url,
                  }}
                />
              ))
            )}
          </View>
        </ScrollView>

        {/* Tab bar — paddingBottom cobre o home indicator */}
        <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
          {([
            { label: 'Início',  Icon: HouseSimple,     active: true  },
            { label: 'Buscar',  Icon: MagnifyingGlass, active: false },
            { label: 'Pedidos', Icon: Scroll,           active: false },
            { label: 'Conta',   Icon: User,             active: false },
          ] as const).map(({ label, Icon, active }) => (
            <Pressable key={label} style={styles.tabItem}>
              <Icon
                size={24}
                color={active ? palette.gray900 : palette.gray400}
                weight={active ? 'fill' : 'regular'}
              />
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

      </SafeAreaView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary, // gray50
  },
  safeArea: {
    flex: 1,
  },

  // Header — mesma cor do background (gray50)
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.screenHorizontal,
    paddingVertical: space.stackMd,
    backgroundColor: colors.background.secondary,
  },
  headerLeft: {
    gap: space.stackXxs,
  },
  headerGreeting: {
    ...typeScale.calloutSemibold,
    color: colors.text.primary,
  },
  addressText: {
    ...typeScale.subheadline,
    color: colors.text.secondary,
  },
  bellButton: {
    padding: space.insetSm,
  },

  // ScrollView
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: space.stackLg,
    paddingBottom: space.stack2xl,
    gap: space.stack2xl,
  },

  block1: {
    gap: space.sectionGap,
  },
  block: {
    gap: space.stackLg,
  },

  pageTitle: {
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: -0.72,
    lineHeight: 26.4,
    color: colors.text.primary,
    paddingHorizontal: space.screenHorizontal,
  },
  sectionTitle: {
    ...typeScale.calloutSemibold,
    color: colors.text.primary,
    paddingHorizontal: space.screenHorizontal,
  },

  // Categorias
  categoriesRow: {
    gap: space.inlineSm,
    paddingHorizontal: space.screenHorizontal,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.inlineXs,
    backgroundColor: colors.border.default, // gray200
    paddingHorizontal: space.insetSm,
    paddingVertical: space.insetSm,
    borderRadius: 999,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: -0.42,
    color: colors.text.primary,
  },

  // Banner promocional
  promoBanner: {
    marginHorizontal: space.screenHorizontal,
    height: 199,
    backgroundColor: colors.brand.primary,
    borderRadius: 20,
    overflow: 'hidden',
  },
  bannerCircle: {
    position: 'absolute',
    width: 237,
    height: 237,
    borderRadius: 118.5,
    backgroundColor: 'rgba(255,255,255,0.12)',
    top: -19,
    right: -25,
  },
  bannerText: {
    position: 'absolute',
    left: 20,
    top: 42,
    width: 176,
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: -0.24,
    lineHeight: 28.8,
    color: colors.text.inverse,
  },
  bannerImageSlot: {
    position: 'absolute',
    right: 16,
    top: 14,
    width: 159,
    height: 159,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  pageDots: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.insetSm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive:   { backgroundColor: palette.white },
  dotInactive: { backgroundColor: 'rgba(255,255,255,0.3)' },

  // Food cards
  foodCardsRow: {
    gap: space.listItemGap,
    paddingHorizontal: space.screenHorizontal,
  },
  foodCard: {
    width: 101,
    gap: space.stackXs,
  },
  foodCardImage: {
    width: 101,
    height: 101,
    borderRadius: 19,
    borderWidth: 1.2,
    borderColor: colors.border.default,
  },
  foodCardName: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: -0.36,
    color: colors.text.primary,
  },

  // Linha de meta (rating, entrega)
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontSize: 12,
    color: colors.text.secondary,
    letterSpacing: -0.36,
  },
  metaGreen: {
    color: colors.feedback.successText,
  },
  metaMedium: {
    fontWeight: '500',
  },
  metaDot: {
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 16,
  },

  // Preço
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  priceText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: -0.42,
    color: colors.feedback.successText,
  },
  discountText: {
    fontSize: 10,
    color: colors.text.tertiary,
    letterSpacing: -0.3,
    marginBottom: 1,
  },

  // Restaurantes
  restaurantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.screenHorizontal,
    paddingVertical: space.insetXs,
  },
  restaurantLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.inlineSm,
    flex: 1,
    minWidth: 0,
  },
  restaurantImage: {
    width: 70,
    height: 70,
    borderRadius: 13,
    borderWidth: 0.843,
    borderColor: colors.border.default,
    flexShrink: 0,
  },
  restaurantInfo: {
    flex: 1,
    gap: space.stackXs,
    minWidth: 0,
  },
  restaurantName: {
    ...typeScale.calloutSemibold,
    color: colors.text.primary,
  },

  // Chip de desconto
  discountChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.inlineXs,
    backgroundColor: '#D3E6FF',
    paddingHorizontal: space.inlineXs,
    paddingVertical: space.inlineXs,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  discountChipText: {
    fontSize: 10,
    color: palette.blue700,
    letterSpacing: -0.3,
  },

  // Tab bar
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background.primary, // branco
    borderTopWidth: 1,
    borderTopColor: colors.border.default,
    paddingTop: space.stackMd,
    paddingHorizontal: space.screenHorizontal,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
    gap: space.stackXxs,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: -0.36,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  tabLabelActive: {
    color: colors.text.primary,
  },

  // Ícone de categoria
  categoryIcon: {
    width: 20,
    height: 20,
  },
  categoryIconPlaceholder: {
    width: 20,
    height: 20,
    backgroundColor: '#E5E7EB',
  },

  // Estados de loading e vazio
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typeScale.subheadline,
    color: colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: space.screenHorizontal,
  },
});
