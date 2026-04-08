import { useState } from "react"
import { TextField, Autocomplete } from "@mui/material"
import { useCitySearch } from "../features/hooks/useWeather"
import type { CityOption } from "../types/model"

interface Props {
  onSelect: (city: CityOption) => void
}

export const CitySearch = ({ onSelect }: Props) => {
  const [input, setInput] = useState("")

  const { data = [], isLoading } = useCitySearch(input)

  return (
    <Autocomplete
      options={data}
      loading={isLoading}
      onChange={(_, value) => value && onSelect(value)}
      onInputChange={(_, value) => setInput(value)}
      getOptionLabel={(option) => option.label}
      renderInput={(params) => (
        <TextField {...params} label="Enter the location" />
      )}
    />
  )
}