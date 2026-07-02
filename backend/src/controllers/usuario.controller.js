import pool from "../../config/db.js";


export async function agregarUsuario(req, res) {
  try {
    const { nombre, correo, contrasena, confirmacion } = req.body;

    if (
      !nombre ||
      nombre.trim() === ""
    ) {
      return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexCorreo.test(correo)) {
      return res.status(400).json({ error: "Correo no válido" });
    }

    if (contrasena.length < 8) {
      return res
        .status(400)
        .json({ error: "La contraseña debe tener al menos 8 caracteres" });
    }

    const regexContrasena = /^(?=.*[a-z]).{8,}$/;

    if (!regexContrasena.test(contrasena)) {
      return res.status(400).json({ error: "La contraseña no cumple con los requisitos" });
    }

    if (contrasena !== confirmacion) {
      return res.status(400).json({ error: "Las contraseñas no coinciden" });
    }

    const [result] = await pool.execute(
      "INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)",
      [nombre, correo, contrasena],
    );
    res.status(201).json({ id: result.insertId, nombre, correo });
  } catch (error) {
    console.error("Error al agregar usuario:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function obtenerUsuarioPorId(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const [usuarios] = await pool.execute(
      "SELECT id, nombre, correo FROM usuarios WHERE id = ?",
      [id],
    );

    if (usuarios.length === 0) {
      res.status(404).json({ error: "Usuario no encontrado" });
      return;
    }

    res.json(usuarios[0]);
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function obtenerUsuarios(req, res) {
  try {
    const [usuarios] = await pool.execute(
      "SELECT id, nombre, correo FROM usuarios"
    );  
    res.json(usuarios);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function elimanarUsuarioId(req, res) {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            res.status(400).json({ error: "ID inválido" });
            return;
        }

        const [result] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            res.status(404).json({ error: "Usuario no encontrado" });
            return;
        }

        res.json({ message: "Usuario eliminado correctamente" });

    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}

export async function actualizarUsuario(req, res) {

  try {
    const { id } = req.params;
    const { nombre, correo, contrasena } = req.body;

    if (!id || isNaN(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const [result] = await pool.execute(
      "UPDATE usuarios SET nombre = ?, correo = ?, contrasena = ? WHERE id = ?",
      [nombre, correo, contrasena, id]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({ error: "Usuario no encontrado" });
      return;
    }   
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error interno del servidor" });
    }
}