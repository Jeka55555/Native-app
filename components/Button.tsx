import { ReactNode } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export interface IButtonProps {
  title: string;
  icon?: ReactNode;
  onPress?: () => void;
}

export default function Button({ title, icon, onPress }: IButtonProps) {
  return (
    <Pressable
      style={[
        styles.conteiner,
        {
          backgroundColor: icon ? "#F8F8F8" : "#4AABF8",
        },
      ]}
      onPress={onPress}
    >
      {icon && icon}
      <Text style={[styles.text, { color: icon ? "#000" : "#fff" }]}>
        {title}
      </Text>
    </Pressable>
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
