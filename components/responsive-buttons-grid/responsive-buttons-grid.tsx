import ThemeButton from '@/components/theme-button';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface ButtonData {
  label: string;
  type?: 'primary' | 'secondary' | 'tertiary';
  onPress?: () => void;
  isWide?: boolean; 
  isEmpty?: boolean;
}

interface ResponsiveButtonsGridProps {
  buttons: ButtonData[];
  columnsPerRow?: number;
}

const ResponsiveButtonsGrid = ({ 
  buttons, 
  columnsPerRow = 4 
}: ResponsiveButtonsGridProps) => {
  

  const gap = 12; 
  const containerPadding = 20;
  const totalGapSpace = gap * (columnsPerRow - 1);
  const availableWidth = screenWidth - (containerPadding * 2) - totalGapSpace;
  
  
  const buttonSize = availableWidth / columnsPerRow;
  const buttonRadius = buttonSize / 2;
  
  // Divide los botones en filas considerando botones anchos
  const getButtonRows = (): ButtonData[][] => {
    const rows: ButtonData[][] = [];
    let currentRow: ButtonData[] = [];
    let currentRowWidth = 0;
    
    for (const button of buttons) {
      const buttonWidth = button.isWide ? 2 : 1;
      
      if (currentRowWidth + buttonWidth <= columnsPerRow) {
        currentRow.push(button);
        currentRowWidth += buttonWidth;
      } else {
        
        while (currentRowWidth < columnsPerRow) {
          currentRow.push({ label: '', type: 'primary' as const, isEmpty: true });
          currentRowWidth += 1;
        }
        rows.push(currentRow);
        currentRow = [button];
        currentRowWidth = buttonWidth;
      }
    }
    
    // Agregar la última fila
    if (currentRow.length > 0) {
      while (currentRowWidth < columnsPerRow) {
        currentRow.push({ label: '', type: 'primary' as const, isEmpty: true });
        currentRowWidth += 1;
      }
      rows.push(currentRow);
    }
    
    return rows;
  };

  const buttonRows = getButtonRows();

  const styles = StyleSheet.create({
    row: {
      flexDirection: 'row',
      marginBottom: gap,
      gap: gap, 
    },
    buttonContainer: {
      width: buttonSize,
      height: buttonSize,
    },
    wideButtonContainer: {
      width: (buttonSize * 2) + gap, 
      height: buttonSize,
    },
    button: {
      width: '100%',
      height: '100%',
      borderRadius: buttonRadius,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      fontSize: Math.min(buttonSize * 0.35, 30), 
      fontWeight: '300',
      fontFamily: 'SpaceMono',
      textAlign: 'center',
    },
    emptySpace: {
      width: buttonSize,
      height: buttonSize,
    }
  });

  return (
    <View>
      {buttonRows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((button, buttonIndex) => {
            // Si es un espacio vacío, no renderizar nada
            if ((button as any).isEmpty) {
              return <View key={`empty-${rowIndex}-${buttonIndex}`} style={styles.emptySpace} />;
            }

            const containerStyle = button.isWide ? styles.wideButtonContainer : styles.buttonContainer;
            
            return (
              <View key={`${rowIndex}-${buttonIndex}`} style={containerStyle}>
                <ThemeButton
                  label={button.label}
                  type={button.type}
                  onPress={button.onPress}
                  customStyle={styles.button}
                  customTextStyle={styles.buttonText}
                />
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
};

export default ResponsiveButtonsGrid;