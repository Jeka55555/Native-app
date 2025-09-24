import { StyleSheet, Text, TextInput, View } from "react-native";

export function Input() {
  return (
    <View>
      <Text></Text>
      <TextInput style={styles.input}></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: 300,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#F8F8F8",
  },
});
