import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { View } from 'react-native'

import { globalStyles } from '@/styles/global-styles'

const RootLayout = () => {

  const [fontsLoaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  })

  if (!fontsLoaded) {
    return null
  }

  return (
    <View style={globalStyles.container}>
      <Slot />
      <StatusBar style="light" />
    </View>
  )
}

export default RootLayout