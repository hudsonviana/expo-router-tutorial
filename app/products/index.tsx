import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function ProductList() {
  return (
    <View style={styles.container}>
      <Text>Product List</Text>
      <Link href={`/products/${1}`}>Produto 1</Link>
      <Link href={`/products/${2}`}>Produto 2</Link>
      <Link href={`/products/${3}`}>Produto 3</Link>

      <Link href={`/products/best-selers/playstation-5`}>
        PlayStatation 5 (best selers)
      </Link>
      <Link href={`/products/deals/black-friday/playstation-5`}>
        PlayStatation 5 (deals)
      </Link>
      <Link href={`/products/search/playstation-5`}>
        PlayStatation 5 (search)
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
})
