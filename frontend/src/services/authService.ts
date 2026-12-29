import { LoginInValidation } from "../Pages/Authentication/Login";
import { SignUpValidation } from "../Pages/Authentication/SignUp";
import Api from "./api-fetch";

interface ResetPasswordPayload {
  Email: string;
  Password: string;
  ResetPasswordCode: string;
}

export const login = async (loginInData: LoginInValidation) => {
  const logInAPI = new Api<any>("/Auth/Login");
  const response = await logInAPI.post(loginInData);
  return response;
};
export const getCurrentUser = async () => {
  const response = await new Api<any>("/Auth/GetCurrentUser/").getAll();
  return response.data;
};
export const initialSignup = async (signupData: SignUpValidation) => {
  const signupApi = new Api<any>("/Auth/InitialRegister");
  const response = await signupApi.post(signupData);
  return response;
};
import axios from "axios";

export const confirmRegistration = async (token: string) => {
  const response = await axios.post(
    "https://ukfsstaging-api.azurewebsites.net/api/Auth/ConfirmRegistration",
    // "https://localhost:44380/api/Auth/ConfirmRegistration",
    token,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response;
};

export const forgotPassword = async (email: string): Promise<any> => {
  var forgetPasswordApi = new Api("/Auth/forgotpassword" + "?email=" + email);
  const response = await forgetPasswordApi.postQuery();
  return response.code;
};

export const confirmCode = async (
  email: string,
  token: string
): Promise<any> => {
  var confirmResetPasswordApi = new Api(
    "/Auth/confirmcode" + "?email=" + email + "&guardCode=" + token.toString()
  );
  const response = await confirmResetPasswordApi.postQuery();
  return response.code;
};

export const resetPassword = async (
  email: string,
  password: string,
  token: string
): Promise<any> => {
  var resetPasswordApi = new Api<ResetPasswordPayload>("/Auth/resetpassword");
  const response = await resetPasswordApi.post({
    Email: email,
    Password: password,
    ResetPasswordCode: token,
  });
  return response.code;
};


export const activateUser = async (userId: number) => {
  const api = new Api<any>(`/Auth/ActivateUser`);

  return await api.update(userId, {});
};