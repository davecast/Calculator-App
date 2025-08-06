import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { Text, type TextProps } from 'react-native';

interface ThemeTextProps extends TextProps {
  variant?: 'h1' | 'h2';
}

const ThemeText = ({ children, variant = 'h1', ...props }: ThemeTextProps) => {
  return (<Text 
    numberOfLines={1}
    adjustsFontSizeToFit
    style={[
    {color: Colors.light.textPrimary, fontFamily: 'SpaceMono'},
    variant === 'h1' && globalStyles.mainText,
    variant === 'h2' && globalStyles.subResult,
  ]} {...props}>{children}</Text>)
}

export default ThemeText