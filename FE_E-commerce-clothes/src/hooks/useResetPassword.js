import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../services/ApiService";

const useResetPassword = () => {
const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["reset-password"],
    mutationFn: ({ token, newPassword }) => resetPassword(token, newPassword),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useResetPassword;
