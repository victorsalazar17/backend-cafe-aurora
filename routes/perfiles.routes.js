const express = require('express')
const router = express.Router()
const { listarPerfiles, obtenerPerfil, actualizarPerfil, eliminarPerfil } = require('../controllers/perfiles.controller')

router.get('/', listarPerfiles)
router.get('/:id', obtenerPerfil)
router.put('/:id', actualizarPerfil)
router.delete('/:id', eliminarPerfil)

module.exports = router
