'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  // Estado para guardar el mensaje del backend
  const [message, setMessagae] = useState<string>('Cargando...')

  // useEffect se ejecuta cuando el componente se monta
  useEffect(() => {
    const fetchAPI = async() => {
      try {
        // Llamada al backend NestJS
        const res = await fetch(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api')

        // Convertimos la respuesta a JSON
        const data = await res.json()

        // Guardamos el mensaje en el estado
        setMessagae(data.message)
      } catch (error) {
        console.error('Error conectando con la API:', error)
        setMessagae('Error al conectar con la API')
      }
    }
    fetchAPI()
  }, [])

  // UI
  return (
    <main style = {{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Frontend Next.js</h1>
      <p>Estado de la API:</p>
      <h2>{message}</h2>
    </main>
  )
}