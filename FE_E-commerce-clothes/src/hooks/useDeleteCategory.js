import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "../services/ApiService";


const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["delete-Category"],
    mutationFn: (id) => deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries("Categorys"); // Refetch Category list
    },
    onError: (error) => {
      console.error("Error deleting Category:", error);
    },
  });

  return { data, error, isLoading, isError, mutate };
};

export default useDeleteCategory;
