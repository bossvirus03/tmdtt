import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../services/ApiService";


const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["delete-product"],
    mutationFn: (id) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries("products"); // Refetch product list
    },
    onError: (error) => {
      console.error("Error deleting product:", error);
    },
  });

  return { data, error, isLoading, isError, mutate };
};

export default useDeleteProduct;
