import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../services/ApiService";

export const useGetAllProducts = () => {
    const query = useQuery({
        queryKey: ["get-all-products"],
        queryFn: getAllProducts,
      });
    
      const { data, isPending, isError, error, refetch } = query;
      return { data, isPending, isError, error, refetch };
    };