import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

function buildUser(authUser, profile, prefs) {
  return {
    id: authUser.id,
    email: authUser.email,
    name: profile?.name ?? '',
    region: profile?.region ?? '',
    phone: profile?.phone ?? '',
    photo: profile?.photo_url ?? '',
    createdAt: profile?.created_at ?? authUser.created_at,
    privacy: {
      firstNameOnly: profile?.first_name_only ?? false,
      productEmails: profile?.product_emails ?? false,
    },
    savedLessons: prefs?.saved_lessons ?? [],
    alertPrefs: {
      regions: prefs?.alert_cities ?? ['lagos'],
      types: prefs?.alert_types ?? ['flood', 'storm'],
      delivery: {
        app: true,
        email: prefs?.alert_email ?? false,
        push: prefs?.alert_push ?? false,
      },
    },
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(true)

  async function loadUser(authUser) {
    if (!authUser) {
      setUser(null)
      return
    }
    const [{ data: profile }, { data: prefs }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', authUser.id).maybeSingle(),
      supabase.from('user_prefs').select('*').eq('user_id', authUser.id).maybeSingle(),
    ])
    setUser(buildUser(authUser, profile, prefs))
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      loadUser(data.session?.user ?? null).then(() => setInitializing(false))
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  async function signUp({ name, email, password, region }) {
    const clean = email.trim().toLowerCase()
    const { data, error } = await supabase.auth.signUp({ email: clean, password })

    if (error) {
      if (error.message.toLowerCase().includes('already registered')) {
        return { ok: false, error: 'An account with this email already exists. Try signing in instead.' }
      }
      return { ok: false, error: error.message }
    }

    if (!data.user) {
      return { ok: false, error: 'Something went wrong creating your account. Please try again.' }
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .insert({ id: data.user.id, name: name.trim(), region })

    if (profileError) {
      return {
        ok: false,
        error: 'Your account was created, but we could not save your details. Please try signing in.',
      }
    }

    await supabase.from('user_prefs').insert({ user_id: data.user.id })
    await loadUser(data.user)

    return { ok: true }
  }

  async function signIn(email, password) {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })
    if (error) {
      return { ok: false, error: 'The email or password is not correct. Please check and try again.' }
    }
    return { ok: true }
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  async function updateProfile(changes) {
    if (!user) return
    const profileUpdates = {}
    const prefsUpdates = {}

    if ('name' in changes) profileUpdates.name = changes.name
    if ('region' in changes) profileUpdates.region = changes.region
    if ('phone' in changes) profileUpdates.phone = changes.phone
    if ('privacy' in changes) {
      profileUpdates.first_name_only = changes.privacy.firstNameOnly
      profileUpdates.product_emails = changes.privacy.productEmails
    }

    if ('photo' in changes) {
      if (!changes.photo) {
        profileUpdates.photo_url = ''
      } else {
        const blob = await (await fetch(changes.photo)).blob()
        const path = `${user.id}.jpg`
        const { error: uploadError } = await supabase.storage
          .from('photos')
          .upload(path, blob, { upsert: true, contentType: 'image/jpeg' })
        if (uploadError) {
          console.log('Photo upload failed', uploadError)
          return
        }
        const { data: urlData } = supabase.storage.from('photos').getPublicUrl(path)
        profileUpdates.photo_url = `${urlData.publicUrl}?updated=${Date.now()}`
      }
    }

    if ('savedLessons' in changes) prefsUpdates.saved_lessons = changes.savedLessons
    if ('alertPrefs' in changes) {
      prefsUpdates.alert_cities = changes.alertPrefs.regions
      prefsUpdates.alert_types = changes.alertPrefs.types
      prefsUpdates.alert_email = changes.alertPrefs.delivery.email
      prefsUpdates.alert_push = changes.alertPrefs.delivery.push
    }

    if (Object.keys(profileUpdates).length > 0) {
      await supabase.from('profiles').update(profileUpdates).eq('id', user.id)
    }
    if (Object.keys(prefsUpdates).length > 0) {
      await supabase.from('user_prefs').update(prefsUpdates).eq('user_id', user.id)
    }

    await loadUser({ id: user.id, email: user.email, created_at: user.createdAt })
  }

  async function changePassword(current, next) {
    const { error: checkError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: current,
    })
    if (checkError) {
      return { ok: false, error: 'Your current password is not correct.' }
    }
    const { error } = await supabase.auth.updateUser({ password: next })
    if (error) {
      return { ok: false, error: error.message }
    }
    return { ok: true }
  }

  async function deleteAccount() {
    if (!user) return
    await supabase.from('posts').delete().eq('author_id', user.id)
    await supabase.from('comments').delete().eq('author_id', user.id)
    await supabase.from('user_prefs').delete().eq('user_id', user.id)
    await supabase.from('profiles').delete().eq('id', user.id)
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider
      value={{ user, initializing, signUp, signIn, signOut, updateProfile, changePassword, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}