import { useMutation } from "@tanstack/react-query";
import { updateCategory } from "../services/ApiService";


const useUpdateCategory = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["update-category"],
    mutationFn: ({ id, categoryData }) => updateCategory(id, categoryData), // nhận 1 object
  });
  return { data, error, isLoading, isError, mutate };
};

export default useUpdateCategory;