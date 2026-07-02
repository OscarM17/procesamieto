import { useState } from 'react';

const initialForm = {
  placa: '',
  tipo: 'carro',
  horas: 0,
  minutos: 0,
};

function ParkingForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialForm);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === 'placa' || name === 'tipo' ? value : Number(value),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
      ...form,
      placa: form.placa.trim().toUpperCase(),
    });
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="placa">Placa</label>
        <input
          id="placa"
          name="placa"
          value={form.placa}
          onChange={updateField}
          placeholder="ABC123"
          autoComplete="off"
          required
        />
      </div>

      <fieldset className="field-group">
        <legend>Tipo de vehiculo</legend>
        <div className="segmented-control">
          <label>
            <input
              type="radio"
              name="tipo"
              value="carro"
              checked={form.tipo === 'carro'}
              onChange={updateField}
            />
            <span>Carro</span>
          </label>
          <label>
            <input
              type="radio"
              name="tipo"
              value="moto"
              checked={form.tipo === 'moto'}
              onChange={updateField}
            />
            <span>Moto</span>
          </label>
        </div>
      </fieldset>

      <div className="time-grid">
        <div className="field-group">
          <label htmlFor="horas">Horas</label>
          <input
            id="horas"
            name="horas"
            type="number"
            min="0"
            value={form.horas}
            onChange={updateField}
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="minutos">Minutos</label>
          <input
            id="minutos"
            name="minutos"
            type="number"
            min="0"
            max="59"
            value={form.minutos}
            onChange={updateField}
            required
          />
        </div>
      </div>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? 'Calculando...' : 'Calcular cobro'}
      </button>
    </form>
  );
}

export default ParkingForm;
