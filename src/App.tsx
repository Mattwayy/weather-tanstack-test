import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './App.css'
import queryClient from './queryClient.tsx'
import Hero from "./components/hero.tsx"


function App() {
  
  return (
    <QueryClientProvider client={queryClient}>
      <Hero />
      {import.meta.env.MODE === 'development' && <ReactQueryDevtools 
        initialIsOpen={false}
        position="top"  
        buttonPosition="bottom-right"  
      />}
    </QueryClientProvider>
  )
}

export default App
