import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const NAME = process.env.SERVER_NAME;
const VERSION = process.env.SERVER_VERSION;
const DESCRIPTION = process.env.SERVER_DESCRIPTION;
const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.json({
    name: NAME,
    version: VERSION,
    description: DESCRIPTION,
    puerto: PORT
  });
});

app.post('/parqueo/calcular', (req, res) => {
    const { placa, tipo, horas, minutos } = req.body;
    if (!placa || (tipo !== "carro" && tipo !== "moto") || !tipo || horas === undefined || minutos === undefined || placa.trim() === '') {
        return res.status(400).json({ error: 'Faltan datos requeridos' });
    }
    if (horas < 0 || minutos < 0 || minutos >= 60) {
        return res.status(400).json({ error: 'Horas o minutos no válidos' });
    }
    if (Number.isNaN(horas) || Number.isNaN(minutos)) {
        return res.status(400).json({ error: 'Horas o minutos no son números válidos' });
    }

    const tarifa=tipo === 'carro' ? 1200 : 500;
    let h=Number(horas);
    let m=Number(minutos);

    if (m > 5) h++;

    const total = h * tarifa;

    res.json({ placa, tipo, tarifa, total, tiempo: horas+":" +minutos, horasCobradas: h });
});

app.listen(PORT, () => {
  console.log(`${NAME} version ${VERSION} is running on port http://localhost:${PORT}`);
});