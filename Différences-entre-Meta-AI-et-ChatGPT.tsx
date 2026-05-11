'use client'
import { useState } from 'react'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const res = await fetch('/api/match', { method: 'POST', body: formData })
    const blob = await res.blob()
    setDownloadUrl(URL.createObjectURL(blob))
    setLoading(false)
  }

  return (
    <main style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <img src="/logo2.png" width={120} />
      <h1>LightAO v1 - Match CCTP → DPGF</h1>
      <form onSubmit={handleSubmit}>
        <p><b>1. CCTP.docx</b> <input type="file" name="cctp" accept=".docx" required /></p>
        <p><b>2. DPGF.xlsx</b> <input type="file" name="dpgf" accept=".xlsx" required /></p>
        <button disabled={loading}>{loading? 'Traitement...' : 'Matcher'}</button>
      </form>
      {downloadUrl && <p><a href={downloadUrl} download="DPGF_matché.xlsx">📥 Télécharger le DPGF matché</a></p>}
    </main>
  )
}