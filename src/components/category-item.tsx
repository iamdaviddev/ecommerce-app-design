import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  View 
} from "react-native";
import type { LucideIcon } from "lucide-react-native";

type CategoryItemProps = {
  icon: LucideIcon;
  onPress?: () => void;
  isActive?: boolean;
};

export default function CategoryItem({
  icon: Icon,
  onPress,
  isActive = false,
}: CategoryItemProps) {
  return (
    <TouchableOpacity
      style={[styles.category, isActive && styles.activeCategory]}
      onPress={onPress}
    >
      <View>
        <Icon size={24} color={isActive ? "#fff" : "#333"} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  category: {
    width: 64,
    height: 64,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#F2F2F2",
    borderColor: '#E5E3E3',
  },
  activeCategory: {
    backgroundColor: "#F17547",
  },
});
