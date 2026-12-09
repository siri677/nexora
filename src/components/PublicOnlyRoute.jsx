import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { AuthLoadingScreen } from './AuthLoadingScreen'

/**
 * PublicOnlyRoute redirects authenticated users away from login and signup routes.
 */
export function PublicOnlyRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <AuthLoadingScreen message="Checking your session..." />
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
