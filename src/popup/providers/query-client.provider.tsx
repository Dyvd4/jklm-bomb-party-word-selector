import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { QueryClient } from "@tanstack/react-query";
import {
  PersistQueryClientProvider,
  type AsyncStorage,
  type MaybePromise,
} from "@tanstack/react-query-persist-client";
import type { PropsWithChildren } from "react";
import { getStorage } from "../shared/utils";

const HOURS_24 = 1000 * 60 * 60 * 24;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      gcTime: HOURS_24,
      staleTime: HOURS_24,
    },
  },
});

class ChromeLocalAsyncStorage implements AsyncStorage {
  getItem(key: string): MaybePromise<string | null | undefined> {
    return getStorage(key);
  }
  setItem(key: string, value: string): MaybePromise<unknown> {
    return chrome.storage.local.set({
      [key]: value,
    });
  }
  removeItem(key: string): MaybePromise<void> {
    return chrome.storage.local.remove(key);
  }
}

const asyncStoragePersister = createAsyncStoragePersister({
  key: "REACT_QUERY_CACHE",
  storage: new ChromeLocalAsyncStorage(),
});

type QueryClientProviderProps = PropsWithChildren<object>;

export function QueryClientProvider({ children }: QueryClientProviderProps) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: asyncStoragePersister,
        maxAge: HOURS_24,
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
