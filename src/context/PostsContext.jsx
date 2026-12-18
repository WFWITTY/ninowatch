import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

const PostsContext = createContext(null)

function mapPost(row, helpfulSet) {
  return {
    id: row.id,
    authorId: row.author_id,
    name: row.display_name,
    location: row.location,
    tag: row.tag,
    text: row.text,
    photo: row.photo_url || null,
    helpful: row.helpful_count,
    helpedByMe: helpfulSet.has(row.id),
    createdAt: new Date(row.created_at).getTime(),
    comments: (row.comments ?? [])
      .map((c) => ({
        id: c.id,
        name: c.display_name,
        text: c.text,
        createdAt: new Date(c.created_at).getTime(),
      }))
      .sort((a, b) => a.createdAt - b.createdAt),
  }
}

export function PostsProvider({ children }) {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data: rows, error: postsError } = await supabase
        .from('posts')
        .select('*, comments(*)')
        .order('created_at', { ascending: false })

      if (postsError) throw postsError

      let helpfulSet = new Set()
      if (user) {
        const { data: votes } = await supabase
          .from('post_helpful')
          .select('post_id')
          .eq('user_id', user.id)
        helpfulSet = new Set((votes ?? []).map((v) => v.post_id))
      }

      setPosts((rows ?? []).map((row) => mapPost(row, helpfulSet)))
    } catch (err) {
      console.log('Could not load posts', err)
      setError('We could not load community posts right now.')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  async function uploadPostPhoto(file) {
    const path = `post-${Date.now()}-${Math.round(Math.random() * 1e6)}.jpg`
    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(path, file, { contentType: file.type || 'image/jpeg' })
    if (uploadError) {
      console.log('Post photo upload failed', uploadError)
      return null
    }
    const { data } = supabase.storage.from('photos').getPublicUrl(path)
    return data.publicUrl
  }

  async function addPost({ name, location, tag, text, photoFile }) {
    if (!user) return { ok: false }

    let photoUrl = ''
    if (photoFile) {
      photoUrl = (await uploadPostPhoto(photoFile)) || ''
    }

    const { error: insertError } = await supabase.from('posts').insert({
      author_id: user.id,
      display_name: name,
      location,
      tag,
      text,
      photo_url: photoUrl,
    })

    if (insertError) {
      console.log('Could not create post', insertError)
      return { ok: false }
    }

    await fetchPosts()
    return { ok: true }
  }

  async function deletePost(id) {
    await supabase.from('posts').delete().eq('id', id)
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  async function toggleHelpful(id) {
    if (!user) return
    const post = posts.find((p) => p.id === id)
    if (!post) return

    if (post.helpedByMe) {
      await supabase.from('post_helpful').delete().eq('post_id', id).eq('user_id', user.id)
      await supabase.from('posts').update({ helpful_count: Math.max(0, post.helpful - 1) }).eq('id', id)
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, helpedByMe: false, helpful: Math.max(0, p.helpful - 1) } : p))
      )
    } else {
      await supabase.from('post_helpful').insert({ post_id: id, user_id: user.id })
      await supabase.from('posts').update({ helpful_count: post.helpful + 1 }).eq('id', id)
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, helpedByMe: true, helpful: p.helpful + 1 } : p))
      )
    }
  }

  async function addComment(postId, { name, text }) {
    if (!user) return
    const { data, error: insertError } = await supabase
      .from('comments')
      .insert({ post_id: postId, author_id: user.id, display_name: name, text })
      .select()
      .single()

    if (insertError) {
      console.log('Could not add comment', insertError)
      return
    }

    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: data.id,
                  name: data.display_name,
                  text: data.text,
                  createdAt: new Date(data.created_at).getTime(),
                },
              ],
            }
          : p
      )
    )
  }

  return (
    <PostsContext.Provider
      value={{ posts, loading, error, retry: fetchPosts, addPost, deletePost, toggleHelpful, addComment }}
    >
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  return useContext(PostsContext)
}