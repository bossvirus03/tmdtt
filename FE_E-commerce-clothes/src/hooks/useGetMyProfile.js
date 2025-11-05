import { useQuery } from "@tanstack/react-query";
import { myProfile } from "../services/ApiService";

export const useMyProfile = () => {
  const query = useQuery({
    queryKey: ["myProfile"],
    queryFn: () => myProfile(),
  });
  const { data, isPending, isError, error, refetch } = query;
  return { data, isPending, isError, error, refetch };
}