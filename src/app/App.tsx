import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/routes'
import { NavigationProgressProvider } from '@/contexts/NavigationProgressContext'

export default function App() {
  return (
    <BrowserRouter>
      <NavigationProgressProvider>
        <AppRoutes />
      </NavigationProgressProvider>
    </BrowserRouter>
  )
}
