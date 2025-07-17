import './index.css'

import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { getUsersOptions } from '~/api/@tanstack/react-query.gen'

export function Component() {
  const { data: users, isLoading, error } = useQuery(getUsersOptions())

  console.log({ users })

  if (isLoading) return <div>Loading users...</div>
  if (error) return <div>Error loading users: {String(error)}</div>

  return (
    <div>
      <h1>Users</h1>
      {users && users.length > 0 ? (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              {user.email} (ID: {user.id})
              <Link to={`/users/${user.id}/edit`}>
                <button>Edit</button>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No users found</p>
      )}
    </div>
  )
}
