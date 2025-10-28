import {  StyleSheet, Text, useColorScheme } from "react-native";
import { Colors } from "../constants/theme";

const Themetext = ({
  style,
  ...props
}) => {
  const theme = useColorScheme();
  const selectT = Colors[theme] ?? Colors.light;
  return (
    
      <Text style={[{color:selectT.text},style]}{...props}>{props.children}</Text>
      
  );
};

export default Themetext;

const styles = StyleSheet.create({
  
});
