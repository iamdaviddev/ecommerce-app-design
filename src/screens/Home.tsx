import { View, Text, Image, SafeAreaView, StyleSheet, StatusBar, ScrollView  } from 'react-native';
import { Header } from '../components/header';
import CategoriesCard from '../components/category-card';
import Card from '../components/card-shop';

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <Header/>
      <View>
        <View style={styles.welcomeView}>
          <Text style={styles.welcomeText}>Hello Gerson</Text>
          <Image source={require('../assets/welcome.png')}/>
        </View>

        <Text style={styles.welcomeSubtext}>Let's start shopping</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.scrollCards}>
          <Text style={styles.scrollCardContent}>
            20% OFF DURING THE{"\n"}
            WEEKEND
          </Text>

          <View style={styles.scrollCardButton}>
            <Text
              style={{color: '#F17547', fontWeight: '700'}}
            >
              GET NOW
            </Text>
          </View>
        </View>

        <View style={styles.scrollCard2}>
          <Text style={styles.scrollCardContent}>
            20% OFF DURING THE{"\n"}
            WEEKEND
          </Text>

          <View style={styles.scrollCardButton}>
            <Text 
              style={{color: '#1383F1', fontWeight: '700'}}
            >
              GET NOW
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.categoriescontainer}>
        <Text style={styles.categoriesText}>
          Top categories
        </Text>

        <Text style={{color: '#F17547'}}>See All</Text>
      </View>

      <CategoriesCard/>

      <Card/>

      <Card/>
    </SafeAreaView>
  )
}


export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFF',
    paddingTop: StatusBar.currentHeight,
    paddingHorizontal: 20,
  },

  welcomeView: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

  },

  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
  },

  welcomeSubtext: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 20,
  },

  scrollContainer: {
    flexDirection: 'row',
    gap: 19,
    marginBottom: 24,
  },

  scrollCards: {
    width: 285,
    height: 130,
    padding: 24,
    backgroundColor: '#F17547',
    borderRadius: 16
  },
  
  scrollCard2: {
    width: 285,
    height: 130,
    padding: 24,
    backgroundColor: '#1383F1',
    borderRadius: 16
  },

  scrollCardContent: {
    color: '#FFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 14,
  },

  scrollCardButton: {
    width: 80,
    height: 32,
    backgroundColor: '#FFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },

  categoriescontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  categoriesText: {
    fontSize: 20,
    fontWeight: '600',
  }
})
