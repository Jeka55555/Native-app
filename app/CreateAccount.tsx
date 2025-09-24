import { Input } from "@/components/Input";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccount() {
  return (
    <SafeAreaView style={styles.conteiner}>
      <Text style={styles.mainText}>Create Account </Text>
      <View>
        <Input />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  mainText: {
    fontSize: 16,
    fontWeight: 500,
  },
});
