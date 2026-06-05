import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ProductType } from '@/components/product';

// Sample products (same as in Catalog)
const sampleProducts: ProductType[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    price: 149.99,
    rating: 5,
    image: require('@/assets/images/products/product1.jpg'),
  },
  {
    id: '2',
    name: 'Smart Watch Series X',
    price: 299.99,
    rating: 4,
    image: require('@/assets/images/products/product2.png'),
  },
  {
    id: '3',
    name: 'Bluetooth Speaker Mini',
    price: 79.99,
    rating: 3,
    image: require('@/assets/images/products/product3.png'),
  },
];

const ProductScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  const product = sampleProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Product not found</Text>
      </View>
    );
  }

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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <Text style={[styles.backText, { color: colors.text }]}>← Back</Text>
      </TouchableOpacity>

      <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
        <Image
          source={product.image}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <Text style={[styles.name, { color: colors.text }]}>
            {product.name}
          </Text>

          <View style={styles.ratingContainer}>
            <View style={styles.rating}>{renderStars(product.rating)}</View>
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
              {product.rating}/5
            </Text>
          </View>

          <Text style={[styles.price, { color: colors.text }]}>
            ${product.price.toFixed(2)}
          </Text>

          <Text style={[styles.description, { color: colors.textSecondary }]}>
            This is a detailed description for {product.name}.
            High-quality product with excellent features and great value for money.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
  },
  backButton: {
    marginBottom: Spacing.two,
    paddingVertical: Spacing.one,
  },
  backText: {
    fontSize: 16,
    fontWeight: '500',
  },
  card: {
    borderRadius: 0,
    padding: Spacing.two,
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
    height: 250,
    overflow: 'hidden',
  },
  content: {
    paddingTop: Spacing.three,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  rating: {
    flexDirection: 'row',
    marginRight: Spacing.two,
  },
  star: {
    fontSize: 20,
    color: '#FFD700',
    marginRight: 2,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.three,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: Spacing.six,
  },
});

export default ProductScreen;