import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

export interface IButtonProps {
  title: string;
  icon?: ReactNode;
}

export default function Button({ title, icon }: IButtonProps) {
  return (
    <View style={[styles.conteiner, { backgroundColor: icon ? "#F8F8F8" : "#4AABF8" }]}>
      {icon && icon}
      <Text style={[styles.text , {color: icon ? "#000" : "#fff"}]}>{title}</Text>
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
    flexDirection: "row",
    gap: 10,
  },
  text: {
    fontSize: 16,
    color: "#fff",
  },
});
