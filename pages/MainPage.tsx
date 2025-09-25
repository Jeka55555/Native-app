import Button from "@/components/Button";
import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function MainPage() {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate("Create" as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require("../assets/images/Gallery.png")}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Lorem ipsum is a placeholder</Text>
        <Text>LoremIpsum</Text>
        <Button title={"Get started"} onPress={handlePress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  content: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    flex: 1,
  },

  image: {
    width: "100%",
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: "500",
  },
});
