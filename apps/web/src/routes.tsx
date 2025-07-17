import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router'

export function AppRouter() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/users">
          <Route index lazy={() => import('./pages/list-users')} />
          <Route path=":userId/edit" lazy={() => import('./pages/edit-user')} />
        </Route>
        <Route path="*" element={<Navigate to="/users" />} />
      </Route>,
    ),
  )

  return <RouterProvider router={router} />
}
