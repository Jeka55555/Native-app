import { StyleSheet, Text, View } from "react-native";

interface IButtomProps {
  title: string;
}

export default function Button({ title }: IButtomProps) {
  return (
    <View style={styles.conteiner}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  conteiner: {
    width: 300,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#4AABF8",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: "#fff",
  },
});
