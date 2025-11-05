import { useMutation } from "@tanstack/react-query";
import { register } from "../services/ApiService";

const useRegister = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["register"],
    mutationFn: (userData) => register(userData),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useRegister;
