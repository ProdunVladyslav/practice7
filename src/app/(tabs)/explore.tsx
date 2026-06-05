import Dropdown from "@/components/dropdown";
import Product, { ProductType } from "@/components/product";
import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

// Sample products - replace images with your own
const sampleProducts: ProductType[] = [
  {
    id: "1",
    name: "Wireless Headphones Pro",
    price: 149.99,
    rating: 5,
    image: require('@/assets/images/products/product1.jpg'),
  },
  {
    id: "2",
    name: "Smart Watch Series X",
    price: 299.99,
    rating: 4,
    image: require("@/assets/images/products/product2.png"),
  },
  {
    id: "3",
    name: "Bluetooth Speaker Mini",
    price: 79.99,
    rating: 3,
    image: require("@/assets/images/products/product3.png"),
  },
];

// Dropdown variants for sorting
const sortVariants = [
  { label: "Sort by...", value: "none" },
  { label: "Rating: High to Low", value: "rating-desc" },
  { label: "Rating: Low to High", value: "rating-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Price: Low to High", value: "price-asc" },
];

const CatalogScreen = () => {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];
  const [products] = useState<ProductType[]>(sampleProducts);
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("none");

  const processedProducts = useMemo(() => {
    let result = [...products];

    // Filter by price
    const priceLimit = parseFloat(maxPrice);
    if (!isNaN(priceLimit) && priceLimit > 0) {
      result = result.filter((p) => p.price <= priceLimit);
    }

    // Sort
    switch (sortBy) {
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "rating-asc":
        result.sort((a, b) => a.rating - b.rating);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      default:
        break;
    }

    return result;
  }, [products, maxPrice, sortBy]);

  const renderProductItem = ({ item }: { item: ProductType }) => (
    <Product product={item} />
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Catalog</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {products.length} {products.length === 1 ? "product" : "products"}
        </Text>
      </View>

      {/* Price Filter */}
      <View style={styles.filterContainer}>
        <TextInput
          style={[
            styles.priceInput,
            {
              backgroundColor: colors.backgroundElement,
              color: colors.text,
              borderColor: colors.textSecondary,
            },
          ]}
          placeholder="Max price..."
          placeholderTextColor={colors.textSecondary}
          keyboardType="numeric"
          value={maxPrice}
          onChangeText={setMaxPrice}
        />
      </View>

      {/* Sort Dropdown */}
      <Dropdown
        variants={sortVariants}
        selectedValue={sortBy}
        onSelect={setSortBy}
        placeholder="Sort by..."
      />

      <FlatList
        data={processedProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyEmoji, { color: colors.textSecondary }]}>
              🔍
            </Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No products found
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: colors.textSecondary }]}
            >
              Try adjusting the price filter
            </Text>
          </View>
        }
        renderItem={renderProductItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.two,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 15,
    marginTop: Spacing.half,
  },
  filterContainer: {
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.two,
  },
  priceInput: {
    width: "85%",
    alignSelf: "center",
    padding: Spacing.two,
    fontSize: 15,
    borderWidth: 1,
    borderRadius: 0,
  },
  list: {
    paddingTop: Spacing.two,
    paddingBottom: Spacing.six,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Spacing.six,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: Spacing.one,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
    paddingHorizontal: Spacing.four,
  },
});

export default CatalogScreen;
