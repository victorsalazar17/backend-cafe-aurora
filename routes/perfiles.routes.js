const express = require('express')
const router = express.Router()

const {
    traerPerfiles,
    traerPerfilPorId,
    actualizarPerfil,
    eliminarPerfil
} = require('./../controllers/perfiles.controller')
const validarToken = require('./../middlewares/auth.middleware')

// CRUD
router.get('/perfiles', validarToken, traerPerfiles)
router.get('/perfil/:id', validarToken, traerPerfilPorId)
router.put('/perfil/:id', validarToken, actualizarPerfil)
router.delete('/perfil/:id', validarToken, eliminarPerfil)

module.exports = router
