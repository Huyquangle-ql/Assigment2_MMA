import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useProductDetail } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import EmptyState from '../components/EmptyState';

const ProductDetailScreen = ({ route }) => {
  const { productId } = route.params;
  const { product, loading, error } = useProductDetail(productId);
  const { addToCart, isInCart, cartItems } = useCart();

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  const getCartQuantity = () => {
    const cartItem = cartItems.find((item) => item.id === product?.id);
    return cartItem ? cartItem.quantity : 0;
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading product details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <EmptyState
          icon="alert-circle-outline"
          title="Error"
          message={error}
        />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <EmptyState
          icon="cube-outline"
          title="Product Not Found"
          message="The product you're looking for doesn't exist"
        />
      </View>
    );
  }

  const inCart = isInCart(product.id);
  const quantity = getCartQuantity();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.category}>{product.category}</Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={20} color="#FFD700" />
              <Text style={styles.rating}>
                {product.rating?.rate || 'N/A'} ({product.rating?.count || 0} reviews)
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {inCart && (
            <View style={styles.inCartBadge}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.inCartText}>
                {quantity} {quantity === 1 ? 'item' : 'items'} in cart
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.addButton, inCart && styles.addButtonActive]}
          onPress={handleAddToCart}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={inCart ? "checkmark" : "cart"} 
            size={24} 
            color="white" 
          />
          <Text style={styles.addButtonText}>
            {inCart ? 'Added to Cart' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: 400,
    backgroundColor: 'white',
    padding: 32,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    backgroundColor: 'white',
    marginTop: 8,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  category: {
    fontSize: 14,
    color: '#6200ee',
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    lineHeight: 32,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  inCartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  inCartText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    backgroundColor: 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  addButton: {
    backgroundColor: '#6200ee',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  addButtonActive: {
    backgroundColor: '#4CAF50',
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default ProductDetailScreen;
