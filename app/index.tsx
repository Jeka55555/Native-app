import Button from "@/components/Button";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.conteiner}>
        <View style={styles.content}>
          <Image
            source={require("../assets/images/Gallery.png")}
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.title}>Lorem ipsum is a placeholder</Text>
          <Text>LoremIpsum</Text>
        </View>
        <Button title={"Get started"} />
      </View>
    </SafeAreaView>
  );
}

export const styles = StyleSheet.create({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 70,
    backgroundColor: "#fff",
  },
  content: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  image: {
    width: "100%",
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: 500,
  },
});
