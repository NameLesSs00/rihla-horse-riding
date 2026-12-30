import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Trip, TripTime } from "@/src/features/tours/types/trip";
import type { BookingResponseData } from "@/src/features/checkout/api/create-booking";

export interface CartItem {
  id: string; // e.g. `${trip.id}-${date}-${tripTime.id}`
  trip: Trip;
  date: string;
  tripTime: TripTime;
  noPerson: number;
}

interface CartStore {
  items: CartItem[];
  lastBooking: BookingResponseData | null;
  setLastBooking: (booking: BookingResponseData | null) => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      lastBooking: null,

      setLastBooking: (booking) => {
        set({ lastBooking: booking });
      },

      addItem: (newItem) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => item.id === newItem.id,
          );

          if (existingItemIndex !== -1) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex] = {
              ...updatedItems[existingItemIndex],
              noPerson:
                updatedItems[existingItemIndex].noPerson + newItem.noPerson,
            };
            return { items: updatedItems };
          }

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getCartTotal: () => {
        return get().items.reduce((total, item) => {
          const unitPrice = item.tripTime?.price ?? item.trip.adultPrice ?? 0;
          return total + item.noPerson * unitPrice;
        }, 0);
      },
    }),
    {
      name: "cart-storage",
      version: 2,
      migrate: (persistedState: unknown, version: number) => {
        if (version < 2) {
          return {
            items: [],
            lastBooking: null,
          };
        }
        return persistedState as CartStore;
      },
    },
  ),
);
