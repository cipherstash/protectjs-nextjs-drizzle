import type { EncryptedData } from '@cipherstash/protect'
import type { InferSelectModel } from 'drizzle-orm'
import { jsonb, text, integer, pgTable } from 'drizzle-orm/pg-core'

// In this example name is "non-sensitive" data, and email is "sensitive" data
export const users = pgTable('users', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: text('name').notNull(),
  // email is sensitive data, so we use jsonb to support Protect.js encryption
  email: jsonb('email').notNull().$type<EncryptedData>(),
})

// Infer the type of the `users` table
export type User = InferSelectModel<typeof users>
