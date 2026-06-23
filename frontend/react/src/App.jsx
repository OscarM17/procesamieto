import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    placa: '',
    tipo: 'carro',
    horas: '',
    minutos: ''
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const horas = parseInt(formData.horas, 10)
      const minutos = parseInt(formData.minutos, 10)

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/parqueo/calcular`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          placa: formData.placa,
          tipo: formData.tipo,
          horas,
          minutos
        })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Error al procesar la solicitud')
        return
      }

      setResult(data)
      setFormData({
        placa: '',
        tipo: 'carro',
        horas: '',
        minutos: ''
      })
    } catch (err) {
      setError('Error al conectar con el servidor: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>🅿️ Sistema de Parqueo</h1>
          <p>Calcula el cobro de estacionamiento</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="placa">Placa del Vehículo</label>
            <input
              type="text"
              id="placa"
              name="placa"
              value={formData.placa}
              onChange={handleChange}
              placeholder="Ej: ABC123"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipo">Tipo de Vehículo</label>
            <select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
            >
              <option value="carro">Carro ($1200/hora)</option>
              <option value="moto">Moto ($500/hora)</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="horas">Horas</label>
              <input
                type="number"
                id="horas"
                name="horas"
                value={formData.horas}
                onChange={handleChange}
                placeholder="0"
                min="0"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="minutos">Minutos</label>
              <input
                type="number"
                id="minutos"
                name="minutos"
                value={formData.minutos}
                onChange={handleChange}
                placeholder="0"
                min="0"
                max="59"
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Calculando...' : 'Calcular Cobro'}
          </button>
        </form>

        {error && (
          <div className="alert alert-error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result">
            <h2>Resultado del Cálculo</h2>
            <div className="result-grid">
              <div className="result-item">
                <span className="label">Placa</span>
                <span className="value">{result.placa}</span>
              </div>
              <div className="result-item">
                <span className="label">Tipo</span>
                <span className="value">{result.tipo === 'carro' ? '🚗 Carro' : '🏍️ Moto'}</span>
              </div>
              <div className="result-item">
                <span className="label">Tarifa</span>
                <span className="value">${result.tarifa.toLocaleString()}</span>
              </div>
              <div className="result-item">
                <span className="label">Tiempo</span>
                <span className="value">{result.tiempo}</span>
              </div>
              <div className="result-item">
                <span className="label">Horas Cobradas</span>
                <span className="value">{result.horasCobradas}</span>
              </div>
              <div className="result-item highlight">
                <span className="label">Total a Pagar</span>
                <span className="value">${result.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
