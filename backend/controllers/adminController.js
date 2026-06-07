const pool = require("../config/db");

const dashboard = async (req, res) => {
    try {

        const users = await pool.query(
            "SELECT COUNT(*) FROM users"
        );

        const stores = await pool.query(
            "SELECT COUNT(*) FROM stores"
        );

        const ratings = await pool.query(
            "SELECT COUNT(*) FROM ratings"
        );

        res.json({
            totalUsers: users.rows[0].count,
            totalStores: stores.rows[0].count,
            totalRatings: ratings.rows[0].count
        });

    } catch (err) {
       console.log(err);
        res.status(500).json(err);
    }
};

const addStore = async (req, res) => {
    try {

        const {
            name,
            email,
            address,
            owner_id
        } = req.body;

        const result = await pool.query(
            `INSERT INTO stores
            (name,email,address,owner_id)
            VALUES($1,$2,$3,$4)
            RETURNING *`,
            [
                name,
                email,
                address,
                owner_id
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

const getUsers = async (req,res)=>{

    try{

        const search =
        req.query.search || "";

        const result =
        await pool.query(
            `
            SELECT
            id,
            name,
            email,
            address,
            role
            FROM users
            WHERE
            LOWER(name) LIKE LOWER($1)
            OR
            LOWER(email) LIKE LOWER($1)
            OR
            LOWER(address) LIKE LOWER($1)
            OR
            LOWER(role) LIKE LOWER($1)
            `,
            [`%${search}%`]
        );

        res.json(result.rows);

    }catch(err){
        console.log(err);
        res.status(500).json(err);
    }
};
module.exports = { dashboard, addStore, getUsers };