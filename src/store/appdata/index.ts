import { getAllCaregiversAPI } from "@/api";
import { User } from "@/types";
import { create } from "zustand";

interface GlobalListState {
  appData: {
    caregivers: {
      loading: boolean;
      data: User[];
      error?: string;
    };
  };
  allLoaded: boolean;
  loadAppData: () => Promise<void>;
}

export const useAppData = create<GlobalListState>((set, get) => ({
  appData: {
    caregivers: {
      loading: false,
      data: [],
      error: undefined
    },
  },
  allLoaded: false,
  loadAppData: async () => {
    const { allLoaded, appData } = get();
    const { caregivers } = appData;

    if (allLoaded || 
      caregivers.loading 
    ) return;

    try {
      set(({
        appData: {
          caregivers: {
            loading: true,
            data: [],
            error: undefined
          },
        }
      }));
      const caregiverRes = await getAllCaregiversAPI();
      
      if (caregiverRes.statusCode === 200) {
        set(({
          appData: {
            ...get().appData,
            caregivers: {
              loading: false,
              data: caregiverRes.data.list,
              error: undefined
            }
          }
        }));
      }
    } catch (error) {
      console.error(error)
    } finally {
      set({allLoaded: true});
    }
    
  }
}));
