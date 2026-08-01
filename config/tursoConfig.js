const { createClient } = require("@libsql/client");
require("dotenv").config();

const TURSO_DB_URL = process.env.TURSO_DB_URL;
const TURSO_DB_TOKEN = process.env.TURSO_DB_TOKEN;

if (!TURSO_DB_URL || !TURSO_DB_TOKEN) {
    throw new Error ('TURSO_DB_URL and TURSO_DB_TOKEN must beset in ');
}

const tClient = createClient({
    url: TURSO_DB_URL,
    authToken: TURSO_DB_TOKEN,
});

module.exports = tClient;