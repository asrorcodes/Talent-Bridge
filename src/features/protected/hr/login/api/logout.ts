export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("registrationStep");
  localStorage.removeItem("userType");
  localStorage.removeItem("user");
};
