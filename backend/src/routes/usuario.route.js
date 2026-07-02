import { Router } from 'express';
import { agregarUsuario, obtenerUsuarioPorId, obtenerUsuarios, elimanarUsuarioId, actualizarUsuario } from '../controllers/usuario.controller.js';

const router = Router();
router.post('/agregar', agregarUsuario);
router.get('/:id', obtenerUsuarioPorId);
router.get('/', obtenerUsuarios);   
router.delete('/:id', elimanarUsuarioId);
router.put('/:id', actualizarUsuario);

export default router;