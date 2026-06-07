const pool = require("../config/db");

const getStores = async (req, res) => {

  try {

    const { search = "" } =
      req.query;

    const result =
      await pool.query(
        `
        SELECT
          stores.*,
          COALESCE(
            AVG(ratings.rating),
            0
          ) AS average_rating
        FROM stores
        LEFT JOIN ratings
        ON stores.id =
           ratings.store_id
        WHERE stores.name
          ILIKE $1
        OR stores.address
          ILIKE $1
        GROUP BY stores.id
        `,
        [`%${search}%`]
      );

    res.json(
      result.rows
    );

  } catch (err) {

    console.log(err);

    res.status(500)
      .json(err);

  }
};
module.exports = {
  getStores
};