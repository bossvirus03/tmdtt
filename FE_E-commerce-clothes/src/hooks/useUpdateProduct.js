import { useMutation } from "@tanstack/react-query";
import { updateProduct } from "../services/ApiService";


const useUpdateProduct = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["update-Product"],
    mutationFn: ({ id, ProductData }) => updateProduct(id, ProductData), // nhận 1 object
  });
  return { data, error, isLoading, isError, mutate };
};

export default useUpdateProduct;