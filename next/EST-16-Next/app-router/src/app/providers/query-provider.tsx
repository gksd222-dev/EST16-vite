'use client'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";


function QueryProvider({children}:{children:React.ReactNode}) {

                                      // lazy init 한번만 실행하려고
  const [queryClient] = useState(()=> new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
  )
}
export default QueryProvider






