import { Menu, Search } from "lucide-react-native";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function Header() {
  return(
    <View style={styles.container}>
      <TouchableOpacity style={styles.btnIcon}>
        <Menu color={'#919191'}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnIcon}>
        <Search color={'#919191'}/>
      </TouchableOpacity>
    </View>
  )
}

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 37,
  },

  btnIcon: {
    backgroundColor: '#F2F2F2',
    padding: 10,
    borderRadius: 100,
  },

  iconsStyle: {
    color: '#919191',
  }
})