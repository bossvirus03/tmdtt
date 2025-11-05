import { useMutation } from "@tanstack/react-query";
import { createUser } from "../services/ApiService";

const useCreateCustomer = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["create-customer"],
    mutationFn: (userData) => createUser(userData),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useCreateCustomer;
