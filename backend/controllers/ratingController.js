const pool = require("../config/db");

const submitRating = async (req, res) => {

    try {

        const { store_id, rating } =
            req.body;

        const user_id =
            req.user.id;

        const existing =
            await pool.query(
                `
                SELECT *
                FROM ratings
                WHERE user_id=$1
                AND store_id=$2
                `,
                [user_id, store_id]
            );

        if (
            existing.rows.length > 0
        ) {

            const updated =
                await pool.query(
                    `
                    UPDATE ratings
                    SET rating=$1
                    WHERE user_id=$2
                    AND store_id=$3
                    RETURNING *
                    `,
                    [
                        rating,
                        user_id,
                        store_id
                    ]
                );

            return res.json(
                updated.rows[0]
            );
        }

        const result =
            await pool.query(
                `
                INSERT INTO ratings
                (user_id,store_id,rating)
                VALUES($1,$2,$3)
                RETURNING *
                `,
                [
                    user_id,
                    store_id,
                    rating
                ]
            );

        res.status(201)
            .json(result.rows[0]);

    } catch (err) {

        console.log(err);

        res.status(500)
            .json(err);

    }
};

const updateRating = async (req,res)=>{
    try{

        const { id } = req.params;
        const { rating } = req.body;

        const result =
        await pool.query(
            `
            UPDATE ratings
            SET rating=$1
            WHERE id=$2
            RETURNING *
            `,
            [rating,id]
        );

        res.json(result.rows[0]);

    }catch(err){
       console.log(err);
        res.status(500).json(err);
    }
};

module.exports={
    submitRating,
    updateRating
};