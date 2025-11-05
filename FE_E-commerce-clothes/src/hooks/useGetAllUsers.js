import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../services/ApiService";

export const useGetAllUsers = () => {
    const query = useQuery({
        queryKey: ["get-all-users"],
        queryFn: getAllUsers,
      });
    
      const { data, isPending, isError, error, refetch } = query;
      return { data, isPending, isError, error, refetch };
    };