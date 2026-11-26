const { log } = require("console");
const dotenvAccess = require("./configs/dotenvAccess");
const app = require("./app");

const port = dotenvAccess.port;
const { pool } = require("./configs/database");

const connectToDatabase = async () => {
    let client;

    try {
        client = await pool.connect();
        await client.query("SELECT 1");
        console.log("Connected to database...");

    } catch (err) {
        log("Failed to connect to database", err);
        process.exit(1);
    }
};

const startServer = () => {
    try {
        app.listen(port, () => {
            log(
                `Server is running on port ${port}...\nAPI Documentation available at http://localhost:${port}/v1/api-docs`
            );
        });
    } catch (err) {
        log("Failed to start server", err);
        process.exit(1);
    }
};

const run = async () => {
    await connectToDatabase();
    startServer();
};

run();