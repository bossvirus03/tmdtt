import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import { removeCartItem } from "../services/ApiService";

const useDeleteCartItem = ( itemId) => {
    const queryClient = useQueryClient();

    const {data, error, isLoading, isError, mutate} = useMutation({
        mutationKey: ["delete-cart-item"],
        mutationFn: (itemId) => removeCartItem(itemId),
        onSuccess: () => {  
            queryClient.invalidateQueries(["cart"]); // Refetch cart items
        },
        onError: (error) => {
            console.error("Error deleting cart item:", error);
        }
    });
    return {data, error, isLoading, isError, mutate};
    
}
export default useDeleteCartItem;