import VerificationIcon from "@/assets/icons/VerificationIcon";
import Button from "@/components/Button";
import { validationSchema, validationValues } from "@/validation/schemas";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Formik } from "formik";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function VerificationPage() {
  const navigation = useNavigation();
  const route = useRoute();
  const email = (route as any)?.params?.email as string | undefined;

  const goBack = () => {
    (navigation as any).goBack();
  };

  const handleSubmit = () => {
    navigation.navigate("Home" as never);
  };
  const initialValues: validationValues = {
    code: ["", "", "", "", "", ""],
  };

  const resndPress = () => {
    alert("The verification code has been sent again.");
  };

  return (
    <SafeAreaView style={styles.conteiner}>
      <View style={styles.header}>
        <Text onPress={goBack} style={styles.back}>
          Back
        </Text>
        <Text style={styles.title}>Verification</Text>
        <View style={styles.space}></View>
      </View>

      <View style={styles.content}>
        <VerificationIcon />

        <View style={styles.mail}>
          <Text style={styles.title}>Verification Code</Text>
          <Text>We have sent the code to:</Text>
          <Text style={{ color: "#60B5FA" }}>{email ?? "Email"}</Text>
        </View>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, errors, touched, handleSubmit }) => (
            <View style={{ alignItems: "center", gap: 20 }}>
              <View style={styles.row}>
                {values.code.map((digit, index) => {
                  const hasError = touched.code && errors.code;
                  return (
                    <TextInput
                      key={index}
                      keyboardType="numeric"
                      maxLength={1}
                      style={[
                        styles.input,
                        hasError ? styles.inputError : null,
                      ]}
                      value={digit}
                      onChangeText={(text) => {
                        const newCode = [...values.code];
                        newCode[index] = text;
                        setFieldValue("code", newCode);
                      }}
                    />
                  );
                })}
              </View>

              {errors.code && touched.code && (
                <Text style={{ color: "#FF0000", marginTop: 5 }}>
                  {errors.code as string}
                </Text>
              )}

              <Button title="Submit" onPress={() => handleSubmit()} />
            </View>
          )}
        </Formik>
        <Text>
          Didn’t receive the code?{" "}
          <Text onPress={resndPress} style={styles.resendText}>
            Resend
          </Text>
        </Text>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
  },
  back: {
    width: 60,
  },
  space: {
    width: 60,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: 48,
  },
  mail: {
    alignItems: "center",
    gap: 5,
  },
  input: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "#F8F8F8",
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
  },
  inputError: {
    borderColor: "#FF0000",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  resendText: { color: "#60B5FA" },
});
