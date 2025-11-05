import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../services/ApiService";

const useDeleteUser = () => {
  const queryClient = useQueryClient();

  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["delete-user"],
    mutationFn: (id) => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries("users"); // Refetch user list
    },
    onError: (error) => {
      console.error("Error deleting user:", error);
    },
  });

  return { data, error, isLoading, isError, mutate };
};

export default useDeleteUser;
