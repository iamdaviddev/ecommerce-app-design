import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import CardProduct from "./card-item";

const products = [
  {
    id: "1",
    name: "Apple Watch",
    price: 45000,
    oldPrice: 55000,
    discount: "50% OFF",
    image: require("../assets/applewatch.png"),
  },

  {
    id: "2",
    name: "Casio Watch",
    price: 45000,
    oldPrice: 55000,
    discount: "50% OFF",
    image: require("../assets/goldwatch.png"),
  },
];

export default function Card() {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CardProduct
            name={item.name}
            price={item.price}
            oldPrice={item.oldPrice}
            discount={item.discount}
            image={item.image}
            onPress={() => console.log("Abrir:", item.name)}
            onFavorite={() => console.log("Favorito:", item.name)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {

  },
  list: {
  },
});
