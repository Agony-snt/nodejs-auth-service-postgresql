const { Pool } = require("pg");
const dotenvAccess = require("./dotenvAccess");

const pool = new Pool({
    host: dotenvAccess.db.host,
    port: Number(dotenvAccess.db.port),
    database: dotenvAccess.db.name,
    user: dotenvAccess.db.user,
    password: dotenvAccess.db.password
});

module.exports = { pool };