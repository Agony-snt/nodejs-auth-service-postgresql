const express = require('express');

const swaggerUI = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");
const router = express.Router();

// const swaggerOptions = {
//     customCss: ".swagger-ui .topbar { display: none };"
// };

router.use(swaggerUI.serve);
router.use(swaggerUI.setup(swaggerDocument, {}));

module.exports = router;