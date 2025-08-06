import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  calculatorContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 10,
    paddingBottom: 40,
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
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 18,
    paddingHorizontal: 10
  },
  button: {
    height: 80,
    width: 80,
    flexBasis: '25%',
    flexShrink: 0,
    flexGrow: 0,
    backgroundColor: Colors.light.darkGrey,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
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