import FacebookIcon from "@/assets/icons/FacebookIcon";
import GoogleIcon from "@/assets/icons/GoogleIcon";
import MailIcon from "@/assets/icons/MailIcon";
import PasswordIcon from "@/assets/icons/PasswordIcon";
import TwitterIcon from "@/assets/icons/TwitterIcon";
import UserIcon from "@/assets/icons/UserIcon";
import Button, { IButtonProps } from "@/components/Button";
import { IInpurProps, Input } from "@/components/Input";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccount() {
  const dataInput: IInpurProps[] = [
    {
      label: "Username",
      placeholder: "Enter your username",
      icon: <UserIcon />,
    },
    {
      label: "Email or Phone number",
      placeholder: "Enter your email or number",
      icon: <MailIcon />,
    },
    {
      label: "Password",
      placeholder: "Enter password",
      icon: <PasswordIcon />,
      isPassword: true,
    },
  ];

  const dataButton: IButtonProps[] = [
    {
      title: "Continue with Google",
      icon: <GoogleIcon />,
    },
    {
      title: "Continue with Twitter",
      icon: <TwitterIcon />,
    },
    {
      title: "Continue with Facebook",
      icon: <FacebookIcon />,
    },
  ];

  return (
    <SafeAreaView style={styles.conteiner}>
      <Text style={styles.mainText}>Create Account </Text>
      <View style={styles.content}>
        {dataInput.map((item, index) => (
          <Input
            key={index}
            label={item.label}
            icon={item.icon}
            placeholder={item.placeholder}
            isPassword={item.isPassword}
          />
        ))}
        <Button title={"Create Account"} />
        <Text>or use social account</Text>
      </View>
      <View style={styles.buttons}>
        {dataButton.map((item, index) => (
          <Button key={index} title={item.title} icon={item.icon} />
        ))}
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
    marginBottom: 45,
  },
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  buttons: {
    gap: 16,
    marginTop: 24,
  },
});
