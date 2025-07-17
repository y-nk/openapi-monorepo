import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getUserOptions, getUserQueryKey, getUsersQueryKey, updateUserMutation } from '~/api/@tanstack/react-query.gen'

export function Component() {
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [email, setEmail] = useState('')

  const { data: user, isLoading, error } = useQuery(getUserOptions({ path: { userId: userId! } }))

  const updateMutation = useMutation({
    ...updateUserMutation(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getUsersQueryKey() })
      await queryClient.invalidateQueries({ queryKey: getUserQueryKey({ path: { userId: userId! } }) })
      navigate('/users')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userId && email) {
      updateMutation.mutate({
        path: { userId },
        body: { email },
      })
    }
  }

  if (isLoading) return <div>Loading user...</div>
  if (error) return <div>Error loading user: {String(error)}</div>
  if (!user) return <div>User not found</div>

  return (
    <div>
      <h1>Edit User</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email || user.email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <button type="submit" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? 'Updating...' : 'Update User'}
          </button>
          <button type="button" onClick={() => navigate('/users')}>
            Cancel
          </button>
        </div>
        {updateMutation.error && <div>Error: {String(updateMutation.error)}</div>}
      </form>
    </div>
  )
}
