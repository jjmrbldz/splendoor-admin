import { CategoryData, ConfigData, LevelData, UserData } from "@/types";
import { create } from "zustand";

interface GlobalListState {
  appData: {
    categories: {
      loading: boolean;
      data: CategoryData[];
      error?: string;
    };
    config: {
      loading: boolean;
      data?: ConfigData;
      error?: string;
    };
    users: {
      loading: boolean;
      data: UserData[];
      error?: string;
    };
    levels: {
      loading: boolean;
      data: LevelData[];
      error?: string;
    };
  };
  allLoaded: boolean;
  loadAppData: () => Promise<void>;
}

export const useAppData = create<GlobalListState>((set, get) => ({
  appData: {
    categories: {
      loading: false,
      data: [],
      error: undefined
    },
    config: {
      loading: false,
      data: undefined,
      error: undefined
    },
    users: {
      loading: false,
      data: [],
      error: undefined
    },
    levels: {
      loading: false,
      data: [],
      error: undefined
    },
  },
  allLoaded: false,
  loadAppData: async () => {
    const { allLoaded, appData } = get();
    const { categories, config, users, levels } = appData;

    if (allLoaded || 
      categories.loading || 
      config.loading || 
      levels.loading || 
      users.loading
    ) return;

    try {
      set(({
        appData: {
          categories: {
            loading: true,
            data: [],
            error: undefined
          },
          config: {
            loading: true,
            data: undefined,
            error: undefined
          },
          users: {
            loading: true,
            data: [],
            error: undefined
          },
          levels: {
            loading: true,
            data: [],
            error: undefined
          },
        }
      }));
      
    } catch (error) {
      
    } finally {
      set({allLoaded: true});
    }
    
  }
}));
