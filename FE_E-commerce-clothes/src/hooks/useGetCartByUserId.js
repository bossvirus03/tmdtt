import { useQuery } from "@tanstack/react-query";
import { getCartByUserId } from "../services/ApiService";

export const useGetCartByUserId = (userId) => {
    const query = useQuery({
        queryKey: ["cart", userId],
        queryFn: () => getCartByUserId(userId),
    });
    const { data, isPending, isError, error, refetch } = query;
    return { data, isPending, isError, error, refetch };
}