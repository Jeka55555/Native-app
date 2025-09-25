import EyeIcon from "@/assets/icons/EyeIcon";
import { ReactNode, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export interface IInputProps {
  label: string;
  placeholder: string;
  isPassword?: boolean;
  icon: ReactNode;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string;
  touched?: boolean;
}

export function Input({
  label,
  placeholder,
  isPassword,
  icon,
  value,
  onChangeText,
  error,
  touched,
}: IInputProps) {
  const [isVisible, setIsVisible] = useState(true);

  const hasError = error && touched;

  return (
    <View>
      <View>
        <Text style={styles.labelText}>{label}</Text>
        <TextInput
          style={[styles.input, hasError && styles.inputError]}
          placeholder={placeholder}
          placeholderTextColor={"#DBDBDB"}
          secureTextEntry={isPassword && isVisible}
          value={value}
          onChangeText={onChangeText}
        />
        <View style={styles.startIcon}>{icon}</View>
        {isPassword && (
          <Pressable onPress={() => setIsVisible(!isVisible)}>
            <View style={styles.endIcon}>
              <EyeIcon />
            </View>
          </Pressable>
        )}
      </View>
      {hasError && <Text style={styles.errorText}>{error}</Text>}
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
    borderWidth: 1,
    borderColor: "transparent",
  },

  labelText: {
    fontSize: 14,
    marginBottom: 5,
  },
  startIcon: {
    position: "absolute",
    bottom: 15,
    left: 15,
  },
  endIcon: {
    position: "absolute",
    bottom: 15,
    right: 15,
  },
  inputError: {
    borderColor: "#FF0000",
  },
  errorText: {
    color: "#FF0000",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
