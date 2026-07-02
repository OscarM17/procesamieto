export function calcularCobro(req, res) {
  const { placa, tipo, horas, minutos } = req.body;
  if (
    !placa ||
    (tipo !== "carro" && tipo !== "moto") ||
    !tipo ||
    horas === undefined ||
    minutos === undefined ||
    placa.trim() === ""
  ) {
    return res.status(400).json({ error: "Faltan datos requeridos" });
  }
  if (horas < 0 || minutos < 0 || minutos >= 60) {
    return res.status(400).json({ error: "Horas o minutos no válidos" });
  }
  if (Number.isNaN(horas) || Number.isNaN(minutos)) {
    return res
      .status(400)
      .json({ error: "Horas o minutos no son números válidos" });
  }

  const tarifa = tipo === "carro" ? 1200 : 500;
  let h = Number(horas);
  let m = Number(minutos);

  if (m > 5) h++;

  const total = h * tarifa;

  res.json({
    placa,
    tipo,
    tarifa,
    total,
    tiempo: horas + ":" + minutos,
    horasCobradas: h,
  });
}


