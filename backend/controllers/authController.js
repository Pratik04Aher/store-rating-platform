const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const bcrypt = require("bcryptjs");

const register = async (req,res)=>{
    try{

        const {name,email,password,address} = req.body;

        const hashedPassword =
            await bcrypt.hash(password,10);

        const result = await pool.query(
            `INSERT INTO users
            (name,email,password,address,role)
            VALUES($1,$2,$3,$4,$5)
            RETURNING *`,
            [
                name,
                email,
                hashedPassword,
                address,
                "USER"
            ]
        );

        res.status(201).json(result.rows[0]);

    }
    catch(err){
        console.log(err);
        res.status(500).json(err);
    }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const user = result.rows[0];
    console.log("Request Email:", email);
console.log("DB User:", user);
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      "secretkey",
      {
        expiresIn: "1d"
      }
    );

    res.json({
      token,
      role: user.role,
      name: user.name
    });

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

const changePassword = async (req, res) => {
    try {

        const { oldPassword, newPassword } = req.body;

        const user = await pool.query(
            "SELECT * FROM users WHERE id=$1",
            [req.user.id]
        );

        const isMatch = await bcrypt.compare(
            oldPassword,
            user.rows[0].password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Old Password Incorrect"
            });
        }

        const hashedPassword =
            await bcrypt.hash(newPassword, 10);

        await pool.query(
            `
            UPDATE users
            SET password=$1
            WHERE id=$2
            `,
            [
                hashedPassword,
                req.user.id
            ]
        );

        res.json({
            message: "Password Updated"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

module.exports={register,login,changePassword};