import { useMutation } from "@tanstack/react-query";
import { createProduct } from "../services/ApiService";

const useCreateProduct = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["create-Product"],
    mutationFn: (userData) => createProduct(userData),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useCreateProduct;
