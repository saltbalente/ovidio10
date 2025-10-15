'use client'

import { useEffect, useState } from 'react'

export default function DynamicTags() {
  const [tags, setTags] = useState<string[]>([])
  
  const allTags = [
    "Curanderos", "Limpias Energéticas", "Sanación Espiritual", "Hierbas Medicinales",
    "Amuletos de Protección", "Rituales Ancestrales", "Guía Espiritual", "Conexión con la Naturaleza",
    "Sabiduría Ancestral", "Medicina Tradicional", "Lectura de Tarot", "Reiki a Distancia",
    "Armonización de Chakras", "Eliminación de Mal de Ojo", "Limpieza de Aura", "Restauración del Alma",
    "Interpretación de Sueños", "Conexión Angelical", "Numerología", "Astrología Kármica",
    "Lectura de Runas", "Péndulo Hebreo", "Registros Akáshicos", "Constelaciones Familiares",
    "Biodescodificación", "Brujos", "Amarres de Amor", "Brujo Mayor", "Centro Espiritista",
    "Brujos en USA", "Brujería Vudú", "Brujería", "Brujos en Consulta Gratis", "Santería", "Espiritistas"
  ]

  const shuffleAndSelect = () => {
    const shuffled = [...allTags].sort(() => Math.random() - 0.5)
    setTags(shuffled.slice(0, 10))
  }

  useEffect(() => {
    shuffleAndSelect()
    const interval = setInterval(shuffleAndSelect, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <nav className="my-8">
      <ul>
        {tags.map((tag, index) => (
          <li key={index}>
            <a href="#">{tag}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

