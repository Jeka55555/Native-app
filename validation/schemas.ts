import * as Yup from "yup";

export const createAccountSchema = Yup.object().shape({
  username: Yup.string().required("Is required"),
  email: Yup.string().email("Invalid email or number").required("Is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 letters")
    .required("Is required"),
});

export const validationSchema = Yup.object().shape({
  code: Yup.array()
    .of(Yup.string().length(1, "Required"))
    .test("complete", "All digits required", (arr) =>
      arr?.every((digit) => digit && digit.trim() !== "")
    ),
});

export interface CreateAccountFormValues {
  username: string;
  email: string;
  password: string;
}

export interface validationValues {
  code: [string, string, string, string, string, string];
}
