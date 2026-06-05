import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

export type ProductType = {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: any;
};

type ProductProps = {
  product: ProductType;
};

const Product = ({ product }: ProductProps) => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const router = useRouter();

  // Render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '★' : '☆'}
        </Text>
      );
    }
    return stars;
  };

  const cardStyle = StyleSheet.flatten([styles.card, { backgroundColor: colors.backgroundElement }]);

  return (
    <TouchableOpacity 
      style={cardStyle} 
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      activeOpacity={0.8}
    >
      <Image source={product.image} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.infoRow}>
          <Text style={[styles.price, { color: colors.text }]}>
            ${product.price.toFixed(2)}
          </Text>
          <View style={styles.rating}>
            {renderStars(product.rating)}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 0,
    padding: Spacing.two,
    marginBottom: Spacing.two,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    width: '85%',
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: 150,
    overflow: 'hidden',
  },
  content: {
    paddingTop: Spacing.two,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.two,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
  },
  rating: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 16,
    color: '#FFD700',
    marginLeft: 2,
  },
});

export default Product;