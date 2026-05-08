import { useState } from 'react'
import FormField from './FormField'

const API_URL = 'https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts'

const INITIAL_FORM = {
  author: '',
  title: '',
  body: '',
  public: false,
}

function PostForm() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Errore durante il salvataggio del post')
      }

      const data = await response.json()
      console.log('Post creato con successo:', data)

      setFormData(INITIAL_FORM)
    } catch (err) {
      console.error(err)
      setError('Qualcosa è andato storto. Riprova.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        label='Autore'
        id='author'
        name='author'
        value={formData.author}
        onChange={handleChange}
        required
      />

      <FormField
        label='Titolo'
        id='title'
        name='title'
        value={formData.title}
        onChange={handleChange}
        required
      />

      <FormField
        label='Testo'
        id='body'
        name='body'
        value={formData.body}
        onChange={handleChange}
        as='textarea'
        rows={6}
        required
      />

      <label htmlFor='public'>
        <input
          id='public'
          name='public'
          type='checkbox'
          checked={formData.public}
          onChange={handleChange}
        />
        Pubblico
      </label>

      <button type='submit' disabled={isLoading}>
        {isLoading ? 'Invio in corso...' : 'Crea post'}
      </button>

      {error && <p>{error}</p>}
    </form>
  )
}

export default PostForm