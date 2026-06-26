const db = require("../config/db");

const getProducts = async () => {
    const result = await db.query("SELECT * FROM products");
    return result.rows;
};

module.exports = {
    getProducts
};