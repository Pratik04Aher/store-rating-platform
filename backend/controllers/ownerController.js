const pool = require("../config/db");

const ownerDashboard =
async(req,res)=>{

    try{

        const ownerId =
        req.user.id;

        const store =
        await pool.query(
            `
            SELECT id,name
FROM stores
WHERE owner_id=$1
            `,
            [ownerId]
        );

        if(store.rows.length===0){
            return res.json({
                message:
                "No Store Found"
            });
        }

        const storeId =
        store.rows[0].id;

        const avgRating =
        await pool.query(
            `
            SELECT
            AVG(rating)
            FROM ratings
            WHERE store_id=$1
            `,
            [storeId]
        );

        const users =
        await pool.query(
            `
            SELECT
            users.name,
            ratings.rating
            FROM ratings
            JOIN users
            ON ratings.user_id=users.id
            WHERE ratings.store_id=$1
            `,
            [storeId]
        );

        res.json({
    storeName:
    store.rows[0].name,

    averageRating:
    avgRating.rows[0].avg,

    users:
    users.rows
});

    }catch(err){
       console.log(err);
        res.status(500).json(err);
    }
};

module.exports={
    ownerDashboard
};