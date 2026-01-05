import { baseUrl } from "../app/apis";

export const loginUserUrl = `${baseUrl}/accounts/login`;
export const logoutUserUrl = `${baseUrl}/accounts/logout`;
export const newUserUrl = `${baseUrl}/accounts/new-user`;
export const verifyUserUrl = `${baseUrl}/accounts/verify-account`;
export const resetUserUrl = `${baseUrl}/accounts/resetpassword`;
export const getUserUrl = `${baseUrl}/accounts/auth-me`;
export const updateUserProfileUrl = `${baseUrl}/accounts/profile`;
export const changeUserPasswordUrl = `${baseUrl}/accounts/change-password`;
export const getUserResourceUrl = `${baseUrl}/resources/71207fdc-9ad9-4d7c-84f7-b2d89a964cc3`;
export const getControllerUrl = `${baseUrl}/resources/:company_id/controllers/:category_id`;
