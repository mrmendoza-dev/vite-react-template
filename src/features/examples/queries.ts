import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api, unwrap } from "@/lib/api-client";

const examplesKey = ["examples"];

export const useExamples = () =>
  useQuery({
    queryKey: examplesKey,
    queryFn: () => unwrap(api.examples.get()),
  });

/** Reloads the list after a change, and shows a message if the change failed. */
const useRefreshExamples = () => {
  const queryClient = useQueryClient();
  return {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: examplesKey }),
    onError: (error: Error) => toast.error(error.message),
  };
};

export const useAddExample = () =>
  useMutation({
    mutationFn: (label: string) => unwrap(api.examples.post({ label })),
    ...useRefreshExamples(),
  });

export const useDeleteExample = () =>
  useMutation({
    mutationFn: (id: number) => unwrap(api.examples({ id }).delete()),
    ...useRefreshExamples(),
  });
