import { useState } from 'react'

const API_URL = 'https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts'

function App() {
  const [formData, setFormData] = useState({
    author: '',
    title: '',
    body: '',
    public: false,
  })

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

      // Richiesta del task: stampare in console i dati restituiti
      console.log('Post creato con successo:', data)

      setFormData({
        author: '',
        title: '',
        body: '',
        public: false,
      })
    } catch (err) {
      console.error(err)
      setError('Qualcosa è andato storto. Riprova.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main>
      <h1>Crea un nuovo post</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='author'>Autore</label>
          <input
            id='author'
            name='author'
            type='text'
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='title'>Titolo</label>
          <input
            id='title'
            name='title'
            type='text'
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='body'>Testo</label>
          <textarea
            id='body'
            name='body'
            value={formData.body}
            onChange={handleChange}
            rows='6'
            required
          />
        </div>

        <div>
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
        </div>

        <button type='submit' disabled={isLoading}>
          {isLoading ? 'Invio in corso...' : 'Crea post'}
        </button>

        {error && <p>{error}</p>}
      </form>
    </main>
  )
}

export default App