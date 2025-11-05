import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/ApiService";

export const useGetProductById = (id) => {
  const query = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  const { data, isPending, isError, error, refetch } = query;

  return { data, isPending, isError, error, refetch };
}