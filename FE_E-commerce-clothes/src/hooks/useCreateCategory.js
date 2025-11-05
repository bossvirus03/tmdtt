import { useMutation } from "@tanstack/react-query";
import { createCategory} from "../services/ApiService";

const useCreateCategory = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["create-category"],
    mutationFn: (userData) => createCategory(userData),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useCreateCategory;
