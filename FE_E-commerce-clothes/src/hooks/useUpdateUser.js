import { useMutation } from "@tanstack/react-query";
import { updateUser } from "../services/ApiService";

const useUpdateUser = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["update-user"],
    mutationFn: ({ id, userData }) => updateUser(id, userData), // nhận 1 object
  });
  return { data, error, isLoading, isError, mutate };
};

export default useUpdateUser;