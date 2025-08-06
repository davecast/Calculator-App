import { globalStyles } from '@/styles/global-styles';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, Text, TextStyle, ViewStyle } from 'react-native';

interface ThemeButtonProps {
  label: string;
  type?: 'primary' | 'secondary' | 'tertiary';
  onPress?: () => void;
  customStyle?: ViewStyle;
  customTextStyle?: TextStyle;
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

const ThemeButton = ({ 
  label, 
  type = 'primary', 
  onPress, 
  customStyle, 
  customTextStyle 
}: ThemeButtonProps) => {
  return (
    <Pressable style={({ pressed }) => {
      const baseStyles = customStyle ? [customStyle, buttonStyleMap[type]] : [button, buttonStyleMap[type]];
      return [...baseStyles, pressed && { opacity: 0.7 }]
    }} onPress={() => {
      if (onPress) {
        onPress()
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft)
      }
    }}>
      <Text style={[
        customTextStyle || buttonText, 
        buttonTextStyleMap[type]
      ]}>
        {label}
      </Text>
    </Pressable>
  )
}

export default ThemeButton