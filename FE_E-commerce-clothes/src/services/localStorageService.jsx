export const KEY_TOKEN = "accessToken";

export const setToken = (token) => {
  const expiryTime = Date.now() + 3600 * 1000; // 1 tiếng
  localStorage.setItem(KEY_TOKEN, token);
  localStorage.setItem("token_expiry", expiryTime);
};

export const getToken = () => {
  return localStorage.getItem(KEY_TOKEN);
};

export const removeToken = () => {
  return localStorage.removeItem(KEY_TOKEN);
};
