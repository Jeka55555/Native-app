import EyeIcon from "@/assets/icons/EyeIcon";
import { ReactNode, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export interface IInpurProps {
  label: string;
  placeholder: string;
  isPassword?: boolean;
  icon: ReactNode;
}

export function Input({ label, placeholder, isPassword, icon }: IInpurProps) {
  const [isVisible, setIsVisible] = useState(true);
  return (
    <View>
      <Text style={styles.labelText}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={"#DBDBDB"}
        secureTextEntry={isPassword && isVisible}
      ></TextInput>
      <View style={styles.stratIcon}>{icon}</View>
      {isPassword && (
        <Pressable onPress={() => setIsVisible(!isVisible)}>
          <View style={styles.endIcon}>
            <EyeIcon />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: 300,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#F8F8F8",
    paddingLeft: 50,
  },
  labelText: {
    fontSize: 14,
    marginBottom: 5,
  },
  stratIcon: {
    position: "absolute",
    bottom: 15,
    left: 15,
  },
  endIcon: {
    position: "absolute",
    bottom: 15,
    right: 15,
  },
});
