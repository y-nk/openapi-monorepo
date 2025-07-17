import z from 'zod'

export const userSchema = z.object({
  id: z.string(),
  email: z.string(),
  createdAt: z.date(),
})

export const createUserSchema = z.object({
  email: z.email(),
})

export const updateUserSchema = z.object({
  email: z.email(),
})
