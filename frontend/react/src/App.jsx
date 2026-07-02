import { useState } from 'react';
import Alert from './components/Alert.jsx';
import ParkingForm from './components/ParkingForm.jsx';
import ResultCard from './components/ResultCard.jsx';
import { calcularCobro } from './services/parqueoService.js';

function App() {
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function handleCalcular(datos) {
    setCargando(true);
    setError('');

    try {
      const respuesta = await calcularCobro(datos);
      setResultado(respuesta);
    } catch (err) {
      setResultado(null);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="workspace" aria-labelledby="page-title">
        <div className="heading">
          <p className="eyebrow">Sistema de Parqueo</p>
          <h1 id="page-title">Cobro de parqueo</h1>
        </div>

        <div className="calculator-layout">
          <ParkingForm onSubmit={handleCalcular} loading={cargando} />

          <section className="result-panel" aria-live="polite">
            {error && <Alert message={error} />}
            <ResultCard result={resultado} />
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;
