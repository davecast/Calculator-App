import ResponsiveButtonsGrid from '@/components/responsive-buttons-grid'
import ThemeText from '@/components/theme-text'
import { useCalculator } from '@/hooks/useCalculator'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const {
  calculatorContainer,
  calculatorPrompt,
} = globalStyles

const CalculatorApp = () => {
  const { 
    formula, 
    number, 
    handleNumber, 
    handleOperator, 
    handleEqual, 
    handleClear, 
    handleDelete, 
    Operator,
    handleToggleSign,
  } = useCalculator()
  const calculatorButtons = [
    { label: 'C', type: 'secondary' as const, onPress: () => handleClear() },
    { label: '+/-', type: 'secondary' as const, onPress: () => handleToggleSign() },
    { label: 'del', type: 'secondary' as const, onPress: () => handleDelete() },
    { label: '÷', type: 'tertiary' as const, onPress: () => handleOperator(Operator.divide) },
    { label: '7', type: 'primary' as const, onPress: () => handleNumber('7') },
    { label: '8', type: 'primary' as const, onPress: () => handleNumber('8') },
    { label: '9', type: 'primary' as const, onPress: () => handleNumber('9') },
    { label: '×', type: 'tertiary' as const, onPress: () => handleOperator(Operator.multiply) },
    { label: '4', type: 'primary' as const, onPress: () => handleNumber('4') },
    { label: '5', type: 'primary' as const, onPress: () => handleNumber('5') },
    { label: '6', type: 'primary' as const, onPress: () => handleNumber('6') },
    { label: '-', type: 'tertiary' as const, onPress: () => handleOperator(Operator.subtract) },
    { label: '1', type: 'primary' as const, onPress: () => handleNumber('1') },
    { label: '2', type: 'primary' as const, onPress: () => handleNumber('2') },
    { label: '3', type: 'primary' as const, onPress: () => handleNumber('3') },
    { label: '+', type: 'tertiary' as const, onPress: () => handleOperator(Operator.add) },
    { label: '0', type: 'primary' as const, onPress: () => handleNumber('0'), isWide: true },
    { label: '.', type: 'primary' as const, onPress: () => handleNumber('.') },
    { label: '=', type: 'tertiary' as const, onPress: () => handleEqual() },
  ];

  return (
    <View style={calculatorContainer}>

      {/* Results */}
      <View style={calculatorPrompt}>
        <ThemeText variant='h1'>
          {formula}
        </ThemeText>
        <ThemeText variant='h2'>
          {number}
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