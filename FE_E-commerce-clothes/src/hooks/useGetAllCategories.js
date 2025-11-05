import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../services/ApiService";


export const useGetAllCategories = () => {
    const query = useQuery({
        queryKey: ["get-all-categories"],
        queryFn: getAllCategories,
      });
    
      const { data, isPending, isError, error, refetch } = query;
      return { data, isPending, isError, error, refetch };
    };