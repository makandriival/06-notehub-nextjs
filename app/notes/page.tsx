import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes, NOTES_PER_PAGE } from "@/lib/api";
import NotesClient from "./Notes.client";

// Render the list on every request so it is always fresh and the API is never
// called at build time.
export const dynamic = "force-dynamic";

export default async function Notes() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, ""],
    queryFn: () => fetchNotes({ page: 1, perPage: NOTES_PER_PAGE, search: "" }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
