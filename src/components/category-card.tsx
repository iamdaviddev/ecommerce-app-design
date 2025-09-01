import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import CategoryItem from "./category-item";
import { 
  Watch, 
  Shirt, 
  Handbag, 
  Footprints, 
  HatGlasses 
} from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

type Category = {
  label: string;
  icon: LucideIcon;
};

type CategoriesListProps = {
  categories?: Category[];
  onSelect?: (category: string) => void;
};

const defaultCategories: Category[] = [
  { label: "Watch", icon: Watch },
  { label: "clothes", icon: Shirt },
  { label: "Handbag", icon: Handbag },
  { label: "Shoes", icon: Footprints },
  { label: "Acessories", icon: HatGlasses },
];

export default function CategoriesCard({
  categories = defaultCategories,
  onSelect,
}: CategoriesListProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (category: Category) => {
    setSelected(category.label);
    if (onSelect) onSelect(category.label);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat, index) => (
        <CategoryItem
          key={index}
          icon={cat.icon}
          isActive={selected === cat.label}
          onPress={() => handleSelect(cat)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 23,
    marginBottom: 24,
  },
});
