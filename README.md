# Sistema de Parqueo

Un sistema completo de cálculo de cobros de estacionamiento con backend en Express.js y frontend en React.

## Requisitos

- Node.js 18+
- npm

## Instalación

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend/react
npm install
```

## Configuración

### Backend (.env)

```env
SERVER_NAME=Sistema de Parqueo
SERVER_VERSION=1.0.0
SERVER_DESCRIPTION=API para calcular cobros de estacionamiento
PORT=3000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
```

## Ejecución

### Backend

```bash
cd backend
npm start
```

El backend estará disponible en `http://localhost:3000`

### Frontend

```bash
cd frontend/react
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## Características

- ✅ Cálculo automático de cobros de estacionamiento
- ✅ Soporte para carros (1200 por hora) y motos (500 por hora)
- ✅ Validación de datos en tiempo real
- ✅ Interfaz moderna y responsiva
- ✅ API REST bien documentada

## API Endpoints

### POST /api/parqueo/calcular

Calcula el cobro de estacionamiento.

**Request:**
```json
{
  "placa": "ABC123",
  "tipo": "carro",
  "horas": 2,
  "minutos": 30
}
```

**Response:**
```json
{
  "placa": "ABC123",
  "tipo": "carro",
  "tarifa": 1200,
  "total": 3600,
  "tiempo": "2:30",
  "horasCobradas": 3
}
```

## Notas

- Si los minutos son mayores a 5, se suma una hora adicional
- Los minutos válidos están entre 0 y 59
- La placa no puede estar vacía
