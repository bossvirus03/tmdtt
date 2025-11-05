import { useMutation } from "@tanstack/react-query";
import { logout } from "../services/ApiService";


const useLogout = () => {
  const { data, error, isLoading, isError, mutate } = useMutation({
    mutationKey: ["log-out"],
    mutationFn: () => logout(),
  });

  return { data, error, isLoading, isError, mutate };
};

export default useLogout;