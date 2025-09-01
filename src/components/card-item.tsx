import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Heart } from "lucide-react-native";

type CardItemProps = {
  image: string;        // URL da imagem
  name: string;
  price: number;
  oldPrice?: number;
  discount?: string;
  onPress?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
};

export default function CardProduct({
  image,
  name,
  price,
  oldPrice,
  discount,
  onPress,
  onFavorite,
  isFavorite = false,
}: CardItemProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Badge de desconto */}
      {discount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discount}</Text>
        </View>
      )}

      {/* Botão de favorito */}
      <TouchableOpacity style={styles.favoriteBtn} onPress={onFavorite}>
        <Heart size={18} color={isFavorite ? "red" : "#999"} fill={isFavorite ? "red" : "transparent"} />
      </TouchableOpacity>

      {/* Imagem do produto */}
      <Image source={image} style={styles.image} resizeMode="contain" />

      {/* Infos */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        <Text style={styles.price}>₦ {price.toLocaleString()}</Text>
        {oldPrice && (
          <Text style={styles.oldPrice}>₦ {oldPrice.toLocaleString()}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 174,
    height: 204,
    backgroundColor: "#F8F8F8",
    borderRadius: 15,
    padding: 10,
    marginRight: 20,
    marginBottom: 20,
    position: "relative",
  },
  
  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    elevation: 2,
  },

  discountText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
  },

  favoriteBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 4,
    elevation: 2,
  },

  image: {
    width: "100%",
    height: 100,
    alignSelf: "center",
    marginTop: 20,
  },

  info: {
    marginTop: 10,
  },

  name: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  oldPrice: {
    fontSize: 13,
    color: "#999",
    textDecorationLine: "line-through",
  },
});
