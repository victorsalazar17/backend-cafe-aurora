const express = require('express')
const router = express.Router()

const {
    traerPerfiles,
    traerPerfilPorId,
    actualizarPerfil,
    eliminarPerfil
} = require('./../controllers/perfiles.controller')

// CRUD
router.get('/perfiles', traerPerfiles)
router.get('/perfil/:id', traerPerfilPorId)
router.put('/perfil/:id', actualizarPerfil)
router.delete('/perfil/:id', eliminarPerfil)

module.exports = router
