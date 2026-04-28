import { useQuery } from "@tanstack/react-query";

const PAGE = 1;
export const PAGE_SIZE = 10;

interface WordsResponse {
  success: true;
  data: {
    filter: {
      length: number;
      startsWith: string;
      endsWith: string;
      contains: string;
    };
    words: string[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
  error: string;
  meta: {
    version: string;
    language: string;
    attribution: string;
  };
}

async function getWordsFromApi(searchTerm: string): Promise<string[]> {
  const params = new URLSearchParams();
  params.set("contains", searchTerm);
  params.set("page", `${PAGE}`);
  params.set("pageSize", `${PAGE_SIZE}`);

  return fetch(
    new URL(`https://api.poocoo.de/api/v1/words?${params.toString()}`),
  )
    .then((res) => res.json() as Promise<WordsResponse>)
    .then((res) => res.data.words);
}

export function useWordsQuery(searchTerm: string | null) {
  return useQuery({
    queryKey: ["words", searchTerm],
    queryFn: async () => {
      if (searchTerm == null) return [];
      return getWordsFromApi(searchTerm!);
    },
    enabled: (searchTerm?.length ?? 0) > 0,
  });
}
