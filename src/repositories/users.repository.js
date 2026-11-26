const { pool } = require("../configs/database");

exports.usersCount = async () => {
    const result = await pool.query(
        "SELECT COUNT(*) AS count FROM users"
    );

    return result.rows[0].count;
};

exports.registerUser = async (
    fullname,
    username,
    email,
    password,
    role,
    refreshToken
) => {
    const result = await pool.query(
        "INSERT INTO users (fullname, username, email, password, role, refreshToken) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
        [fullname, username, email, password, role, refreshToken]
    );

    return result.rows[0];
};

exports.chechEmailAndUsername = async (email, username) => {
    const result = await pool.query(
        `SELECT * FROM users
        WHERE email = $1 OR username = $2`,
        [email, username]
    );

    return result.rows[0];
}

exports.loginUser = async (identifier) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1 OR username = $1 LIMIT 1",
        [identifier]
    );

    return result.rows[0];
};

exports.updateRefreshToken = async (id, refreshToken) => {
    const result = await pool.query(
        `UPDATE users
        SET refreshToken = $1
        WHERE id = $2
        RETURNING id`,
        [refreshToken, id]
    );

    return result.rowCount > 0;
};

exports.logout = async (id) => {
    const result = await pool.query(
        `UPDATE users
        SET refreshToken = NULL
        WHERE id = $1
        RETURNING id`,
        [id]
    );

    return result.rowCount > 0;
};

exports.removeAccount = async (id) => {
    const result = await pool.query(
        `DELETE FROM users
        WHERE id = $1
        RETURNING id`,
        [id]
    );

    return result.rowCount > 0;
};

exports.findByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users
        WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

exports.findById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM users
        WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

exports.findMe = async (id) => {
    const result = await pool.query(
        `SELECT fullname, username, email, role
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

exports.showAll = async (page, limit) => {
    const offset = (page - 1) * limit;

    const [usersResult, countResult] = await Promise.all([
        pool.query(
            `SELECT fullname, username, email, role
             FROM users
             ORDER BY id
             LIMIT $1 OFFSET $2`,
            [limit, offset]
        ),
        pool.query(
            "SELECT COUNT(*) AS total FROM users"
        )
    ]);

    return {
        users: usersResult.rows,
        totalUsers: Number(countResult.rows[0].total)
    };
};