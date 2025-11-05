import { useMutation } from "@tanstack/react-query";
import { login } from "../services/ApiService";
import { jwtDecode } from "jwt-decode";
const useLogin = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["log-in"],
    mutationFn: ({ email, password }) => login(email, password),
    onSuccess: (response) => {
      const userId = jwtDecode(response.data.data.token).sub;
      console.log("Login successful:", userId);
      localStorage.setItem("userId", userId); // Lưu userId vào localStorage
    },
  });

  return { data, error, isLoading, isError, mutate };
};

export default useLogin;
