import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCartItem } from "../services/ApiService";

const useAddCartItem = () => {
     const queryClient = useQueryClient();
    const {data, error, isLoading, isError, mutate} = useMutation({
        mutationKey: ["add-cart-item"],
        mutationFn: (cartItem) => addCartItem(cartItem),
        onSuccess: () => {
            queryClient.invalidateQueries(["cart"]); 
        },
        onError: (error) => {
            console.error("Error adding cart item:", error);
        }
    });
    return { data, error, isLoading, isError, mutate };
};
export default useAddCartItem;