import FacebookIcon from "@/assets/icons/FacebookIcon";
import GoogleIcon from "@/assets/icons/GoogleIcon";
import MailIcon from "@/assets/icons/MailIcon";
import PasswordIcon from "@/assets/icons/PasswordIcon";
import TwitterIcon from "@/assets/icons/TwitterIcon";
import UserIcon from "@/assets/icons/UserIcon";
import Button, { IButtonProps } from "@/components/Button";
import { Input } from "@/components/Input";
import {
  CreateAccountFormValues,
  createAccountSchema,
} from "@/validation/schemas";
import { useNavigation } from "@react-navigation/native";

import { Formik } from "formik";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccountPage() {
  const navigation = useNavigation();
  const initialValues: CreateAccountFormValues = {
    username: "",
    email: "",
    password: "",
  };

  const handleSubmit = (values: CreateAccountFormValues) => {
    alert("Account created successfully!");
    (navigation as any).navigate("Verification", { email: values.email });
  };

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

  const goBack = () => {
    (navigation as any).goBack();
  };

  return (
    <SafeAreaView style={styles.conteiner}>
      <View>
        <Text onPress={goBack}>Back</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.mainText}>Create Account </Text>

        <Formik
          initialValues={initialValues}
          validationSchema={createAccountSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleSubmit }) => (
            <View style={styles.form}>
              <Input
                label="Username"
                placeholder="Enter your username"
                icon={<UserIcon />}
                value={values.username}
                onChangeText={handleChange("username")}
                error={errors.username}
                touched={touched.username}
              />

              <Input
                label="Email or Phone number"
                placeholder="Enter your email or number"
                icon={<MailIcon />}
                value={values.email}
                onChangeText={handleChange("email")}
                error={errors.email}
                touched={touched.email}
              />

              <Input
                label="Password"
                placeholder="Enter password"
                icon={<PasswordIcon />}
                isPassword={true}
                value={values.password}
                onChangeText={handleChange("password")}
                error={errors.password}
                touched={touched.password}
              />

              <Button title="Create Account" onPress={() => handleSubmit()} />

              <Text style={styles.orText}>or use social account</Text>
            </View>
          )}
        </Formik>

        <View style={styles.buttons}>
          {dataButton.map((item, index) => (
            <Button key={index} title={item.title} icon={item.icon} />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  conteiner: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  form: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  mainText: {
    fontSize: 16,
    fontWeight: 500,
    marginBottom: 45,
  },

  orText: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
  buttons: {
    gap: 16,
    marginTop: 24,
  },
});
