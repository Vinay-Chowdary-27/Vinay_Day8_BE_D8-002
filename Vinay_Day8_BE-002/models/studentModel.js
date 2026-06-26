const db = require("../config/db");

const getStudents = async () => {
    const result = await db.query("SELECT * FROM students");
    return result.rows;
};

module.exports = {
    getStudents
};