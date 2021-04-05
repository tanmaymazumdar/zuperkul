import { createContext, useContext } from 'react'

const AppContext = createContext(null)

export function AppProvider(props) {
  const state = {
    user: localStorage.getItem('auth') ? JSON.parse(localStorage.getItem('auth')) : null,
  }
  return <AppContext.Provider {...props} value={{ state }} />
}

export function useApp() {
  return useContext(AppContext)
}
