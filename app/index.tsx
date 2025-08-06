import ThemeButton from '@/components/theme-button'
import ThemeText from '@/components/theme-text'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const {
  calculatorContainer,
  row,
} = globalStyles

const CalculatorApp = () => {
  return (
    <View style={calculatorContainer}>

      {/* Results */}
      <View>
        <ThemeText variant='h1'>
          60 x 40
        </ThemeText>
        <ThemeText variant='h2'>
          240
        </ThemeText>
      </View>

      {/* Buttons */}
      <View style={row}>
        <ThemeButton label='C' type='secondary' />
        <ThemeButton label='+/-' type='secondary' />
        <ThemeButton label='del' type='secondary' />
        <ThemeButton label='÷' type='tertiary' />
        <ThemeButton label='7'  />
      </View>
    </View> 
  )
}

export default CalculatorApp