const Client = require('../models/Client')

const camposPerfil = 'nombre email telefono productoFavorito'

const listarPerfiles = async (peticion, respuesta) => {
    try {
        const perfiles = await Client.find().select(camposPerfil)
        respuesta.json(perfiles)
    } catch (error) {
        respuesta.status(500).json({ msg: 'Error al consultar perfiles' })
    }
}

const obtenerPerfil = async (peticion, respuesta) => {
    try {
        const perfil = await Client.findById(peticion.params.id).select(camposPerfil)
        if (!perfil) return respuesta.status(404).json({ msg: 'Perfil no encontrado' })
        respuesta.json(perfil)
    } catch (error) {
        respuesta.status(400).json({ msg: 'Identificador de perfil inválido' })
    }
}

const actualizarPerfil = async (peticion, respuesta) => {
    try {
        const { nombre, email, telefono, productoFavorito } = peticion.body
        const perfil = await Client.findByIdAndUpdate(peticion.params.id,
            { nombre, email, telefono, productoFavorito },
            { new: true, runValidators: true }).select(camposPerfil)
        if (!perfil) return respuesta.status(404).json({ msg: 'Perfil no encontrado' })
        respuesta.json(perfil)
    } catch (error) {
        respuesta.status(400).json({ msg: 'No se pudo actualizar el perfil' })
    }
}

const eliminarPerfil = async (peticion, respuesta) => {
    try {
        const perfil = await Client.findByIdAndDelete(peticion.params.id).select(camposPerfil)
        if (!perfil) return respuesta.status(404).json({ msg: 'Perfil no encontrado' })
        respuesta.json({ msg: 'Perfil eliminado' })
    } catch (error) {
        respuesta.status(400).json({ msg: 'No se pudo eliminar el perfil' })
    }
}

module.exports = { listarPerfiles, obtenerPerfil, actualizarPerfil, eliminarPerfil }
