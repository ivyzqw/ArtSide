
import { supabase } from './supabase'

export async function register(
  email: string,
  password: string,
  username: string
) {
  const cleanUsername = username.trim().toLowerCase()

  if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
    throw new Error('Username must be 3-20 characters')
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username: cleanUsername }
    }
  })

  if (error) throw error
  return data
}

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) throw error
  return data
}

export async function logout() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
