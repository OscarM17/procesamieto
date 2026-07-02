const currency = new Intl.NumberFormat('es-CR', {
  style: 'currency',
  currency: 'CRC',
  maximumFractionDigits: 0,
});

function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="empty-state">
        <span>Total</span>
        <strong>{currency.format(0)}</strong>
      </div>
    );
  }

  return (
    <article className="summary">
      <div className="summary-total">
        <span>Total a pagar</span>
        <strong>{currency.format(result.total)}</strong>
      </div>

      <dl className="summary-list">
        <div>
          <dt>Placa</dt>
          <dd>{result.placa}</dd>
        </div>
        <div>
          <dt>Vehiculo</dt>
          <dd>{result.tipo}</dd>
        </div>
        <div>
          <dt>Tarifa</dt>
          <dd>{currency.format(result.tarifa)}</dd>
        </div>
        <div>
          <dt>Tiempo</dt>
          <dd>{result.tiempo}</dd>
        </div>
        <div>
          <dt>Horas cobradas</dt>
          <dd>{result.horasCobradas}</dd>
        </div>
      </dl>
    </article>
  );
}

export default ResultCard;
