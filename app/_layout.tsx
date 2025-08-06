import { useFonts } from 'expo-font'
import * as NavigationBar from 'expo-navigation-bar'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React, { useEffect } from 'react'
import { Platform, View } from 'react-native'

import { globalStyles } from '@/styles/global-styles'

const RootLayout = () => {

  const [fontsLoaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  })

  useEffect(() => {
    if (Platform.OS === 'android') {
      // NavigationBar.setStyle('dark');
      NavigationBar.setStyle('light');
     
    }
  }, [])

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