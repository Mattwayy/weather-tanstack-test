import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ICityOption } from '../features/types/weather'


interface IWeatherStoreState {
  selectedCity: ICityOption | null
  setSelectedCity: (city: ICityOption | null) => void
}

export const useWeatherStore = create<IWeatherStoreState>()(
  persist(
    (set) => ({
      selectedCity: null,
      setSelectedCity: (city) => set({ selectedCity: city }),
    }),
    { name: 'weather-storage'}
  )
)
 