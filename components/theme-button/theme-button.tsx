import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { Pressable, Text } from 'react-native';

interface ThemeButtonProps {
  label: string;
  type?: 'primary' | 'secondary' | 'tertiary';
  onPress?: () => void;
}

const { 
  button, 
  buttonText, 
  buttonPrimary, 
  buttonSecondary, 
  buttonTertiary,
  buttonTextPrimary,
  buttonTextSecondary,
  buttonTextTertiary 
} = globalStyles;

const buttonStyleMap = {
  primary: buttonPrimary,
  secondary: buttonSecondary,
  tertiary: buttonTertiary,
} as const;

const buttonTextStyleMap = {
  primary: buttonTextPrimary,
  secondary: buttonTextSecondary,
  tertiary: buttonTextTertiary,
} as const;

const ThemeButton = ({ label, type = 'primary', onPress }: ThemeButtonProps) => {
  return (
    <Pressable style={[button, buttonStyleMap[type]]} onPress={onPress}>
      <Text style={[buttonText, buttonTextStyleMap[type]]}>{label}</Text>
    </Pressable>
  )
}

export default ThemeButton