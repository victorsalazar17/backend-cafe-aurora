const { body } = require('express-validator')

const validacionRegistrar = [
    body('nombre')
        .trim()
        .notEmpty().withMessage('Hey, el nombre es obligatorio!')
        .isLength({ min: 3, max: 50 })
        .withMessage('Hey! El nombre debe tener entre 3 y 50 caracteres'),

    body('email')
        .trim()
        .notEmpty().withMessage('Hey, el email no puede estar vacío!')
        .isEmail().withMessage('Hey! Debes enviar un email válido')
        .normalizeEmail(),

    body('password')
        .notEmpty().withMessage('Hey, la contraseña es obligatoria!')
        .isStrongPassword().withMessage('Hey! La contraseña debe de tener minimo 8 caracteres, mayus, minus, nums y al menos un caracter especial'),
    
    body('telefono')
        .notEmpty().withMessage('Hey, el teléfono no puede estar vacío!')
        .isNumeric().withMessage('Hey! El teléfono solo debe contener números')
        .isLength({ min: 10, max: 10 })
        .withMessage('Hey! El teléfono debe tener exactamente 10 dígitos'),

    body('productoFavorito')
        .trim()
        .notEmpty().withMessage('Hey, debes ingresar tu producto favorito')
];

const validacionLogin = [
    body('email')
        .notEmpty().withMessage('El email no puede estar vacio!'),
    body('password')
        .notEmpty().withMessage('La contraseña es obligatoria!')    
]

module.exports = {
    validacionRegistrar,
    validacionLogin
}