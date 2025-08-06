import ResponsiveButtonsGrid from '@/components/responsive-buttons-grid'
import ThemeText from '@/components/theme-text'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const {
  calculatorContainer,
  calculatorPrompt,
} = globalStyles

const CalculatorApp = () => {
  const calculatorButtons = [
    { label: 'C', type: 'secondary' as const, onPress: () => console.log('C') },
    { label: '+/-', type: 'secondary' as const, onPress: () => console.log('+/-') },
    { label: 'del', type: 'secondary' as const, onPress: () => console.log('del') },
    { label: '÷', type: 'tertiary' as const, onPress: () => console.log('÷') },
    { label: '7', type: 'primary' as const, onPress: () => console.log('7') },
    { label: '8', type: 'primary' as const, onPress: () => console.log('8') },
    { label: '9', type: 'primary' as const, onPress: () => console.log('9') },
    { label: '×', type: 'tertiary' as const, onPress: () => console.log('×') },
    { label: '4', type: 'primary' as const, onPress: () => console.log('4') },
    { label: '5', type: 'primary' as const, onPress: () => console.log('5') },
    { label: '6', type: 'primary' as const, onPress: () => console.log('6') },
    { label: '-', type: 'tertiary' as const, onPress: () => console.log('-') },
    { label: '1', type: 'primary' as const, onPress: () => console.log('1') },
    { label: '2', type: 'primary' as const, onPress: () => console.log('2') },
    { label: '3', type: 'primary' as const, onPress: () => console.log('3') },
    { label: '+', type: 'tertiary' as const, onPress: () => console.log('+') },
    { label: '0', type: 'primary' as const, onPress: () => console.log('0'), isWide: true },
    { label: '.', type: 'primary' as const, onPress: () => console.log('.') },
    { label: '=', type: 'tertiary' as const, onPress: () => console.log('=') },
  ];

  return (
    <View style={calculatorContainer}>

      {/* Results */}
      <View style={calculatorPrompt}>
        <ThemeText variant='h1'>
          60 x 40
        </ThemeText>
        <ThemeText variant='h2'>
          240
        </ThemeText>
      </View>

      {/* Buttons */}
      <ResponsiveButtonsGrid 
        buttons={calculatorButtons}
        columnsPerRow={4}
      />
    </View> 
  )
}

export default CalculatorApp