const Client = require('./../models/Client')

const camposPerfil = 'nombre email telefono productoFavorito'

const traerPerfiles = async(peticion, respuesta) => {
    try {
        const perfiles = await Client.find().select(camposPerfil)

        return respuesta.status(200).json({
            perfiles
        })
    } catch(error) {
        return respuesta.status(500).json({
            msg: 'Error al consultar perfiles'
        })
    }
}

const traerPerfilPorId = async(peticion, respuesta) => {
    try {
        const perfilId = peticion.params.id
        const perfil = await Client.findById(perfilId).select(camposPerfil)

        if(!perfil) return respuesta.status(404).json({
            msg: 'Perfil no encontrado'
        })

        return respuesta.status(200).json({
            perfil
        })
    } catch(error) {
        return respuesta.status(400).json({
            msg: 'Identificador de perfil inválido'
        })
    }
}

const actualizarPerfil = async(peticion, respuesta) => {
    try {
        const perfilId = peticion.params.id
        const nombre = peticion.body.nombre
        const email = peticion.body.email
        const telefono = peticion.body.telefono
        const productoFavorito = peticion.body.productoFavorito

        const perfil = await Client.findByIdAndUpdate(
            perfilId,
            { nombre, email, telefono, productoFavorito },
            {
                returnDocument: 'after',
                runValidators: true
            }
        ).select(camposPerfil)

        if(!perfil) return respuesta.status(404).json({
            msg: 'Perfil no encontrado'
        })

        return respuesta.status(200).json({
            perfil
        })
    } catch(error) {
        return respuesta.status(400).json({
            msg: 'No se pudo actualizar el perfil'
        })
    }
}

const eliminarPerfil = async(peticion, respuesta) => {
    try {
        const perfilId = peticion.params.id
        const perfil = await Client.findByIdAndDelete(perfilId).select(camposPerfil)

        if(!perfil) return respuesta.status(404).json({
            msg: 'Perfil no encontrado'
        })

        return respuesta.status(200).json({
            msg: 'Perfil eliminado'
        })
    } catch(error) {
        return respuesta.status(400).json({
            msg: 'No se pudo eliminar el perfil'
        })
    }
}

module.exports = {
    traerPerfiles,
    traerPerfilPorId,
    actualizarPerfil,
    eliminarPerfil
}
