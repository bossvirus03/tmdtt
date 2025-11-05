import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../services/ApiService";

const useForgotPassword = () => {
const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["forgot-password"],
    mutationFn: ({ email }) => forgotPassword(email),
  });
  return { data, error, isLoading, isError, mutate };
};

export default useForgotPassword;
