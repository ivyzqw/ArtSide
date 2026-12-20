
import { supabase } from './supabase'

export async function getProfile(username: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, display_name, bio, avatar_url, created_at')
    .eq('username', username.toLowerCase())
    .single()

  if (error) throw error

  return data
}

export async function updateProfile(
  updates: {
    display_name?: string
    bio?: string
    avatar_url?: string
  }
) {
  const { data: userData, error: userError } =
    await supabase.auth.getUser()

  if (userError) throw userError
  if (!userData.user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userData.user.id)
    .select()
    .single()

  if (error) throw error

  return data
}
