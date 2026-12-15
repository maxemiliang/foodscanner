import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Image } from "expo-image";

import globalStyles from "../../lib/global-styles";
import { fetchProduct } from "../../lib/api";
import { useCallback, useState } from "react";
import { useEffect } from "react";

export default function Product() {
  const { barcode } = useLocalSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProduct = useCallback(async () => {
    try {
      const result = await fetchProduct(barcode);
      if (result.found) {
        setProduct(result.product);
      } else {
        setProduct(null);
      }
    } finally {
      setLoading(false);
    }
  }, [barcode]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  if (loading) {
    return (
      <View style={globalStyles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={globalStyles.container}>
        <Text>No product found</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {product.image_front_url ? (
        <Image
          source={{ uri: product.image_front_url }}
          style={styles.image}
          contentFit="contain"
        ></Image>
      ) : null}
      <Text style={styles.productTitle}>
        {product.brands} {product.product_name} {product.quantity}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  productTitle: {
    fontSize: 24,
    color: "gray",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 5,
  },
});
