import { Colors } from "@/constants/Colors";
import { Dimensions, StyleSheet } from "react-native";

const { width: screenWidth } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  calculatorContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    paddingBottom: 40,
  },
  calculatorPrompt: {
    marginBottom: 40,
  },
  mainText: {
    color: Colors.light.textPrimary,
    fontSize: 70,
    textAlign: 'right',
    fontWeight: '400',
    // fontFamily: 'SpaceMono',
  },
  subResult: {
    color: Colors.light.textSecondary,
    fontSize: 40,
    textAlign: 'right',
    fontWeight: '300',
  },
  buttonsContainer: {
    paddingHorizontal: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    paddingHorizontal: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 18,
  },
  button: {
    height: Math.min((screenWidth - 60) / 4, 80),
    width: Math.min((screenWidth - 60) / 4, 80),
    backgroundColor: Colors.light.darkGrey,
    borderRadius: Math.min((screenWidth - 60) / 8, 40),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    opacity: 1,
  },
  responsiveButton: {
    height: (screenWidth - 80) / 4,
    width: (screenWidth - 80) / 4,
    backgroundColor: Colors.light.darkGrey,
    borderRadius: (screenWidth - 80) / 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    marginVertical: 5,
    opacity: 1,
  },
  buttonText: {
    textAlign: 'center',
    padding: 10,
    fontSize: 30,
    fontWeight: "300",
    fontFamily: 'SpaceMono',
  },
  // Button type classes
  buttonPrimary: {
    backgroundColor: Colors.light.darkGrey,
  },
  buttonSecondary: {
    backgroundColor: Colors.light.lightGrey,
  },
  buttonTertiary: {
    backgroundColor: Colors.light.orange,
  },
  // Button text type classes
  buttonTextPrimary: {
    color: Colors.light.textPrimary,
  },
  buttonTextSecondary: {
    color: Colors.light.background,
  },
  buttonTextTertiary: {
    color: Colors.light.textPrimary,
  }
});