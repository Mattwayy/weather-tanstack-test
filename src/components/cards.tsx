import { Skeleton } from "@mui/material"

export const WeatherSkeleton = () => {
  return (
    <div style={{ padding: 16 }}>
      <Skeleton variant="text" width={120} height={40} />
      <Skeleton variant="rectangular" width="100%" height={100} />
      <Skeleton variant="rectangular" width="100%" height={80} style={{ marginTop: 10 }} />
    </div>
  )
}