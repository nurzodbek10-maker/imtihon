import pool from "../configs/database.config.js";


// POST /api/post
export const createLikes = async (req, res) => {
  const { name, phone, email } = req.body;

  const { rows } = await pool.query(
    `INSERT INTO likes (name, phone, email) VALUES ($1, $2, $3) RETURNING *;`,
    [name, phone, email]
  );

  res.status(201).json({ success: true, data: rows[0] });
};  

// DELETE /api/likes
//:id
export const deleteLikes = async (req, res) => {
  const { id } = req.params;

  const { rowCount } = await pool.query(`DELETE FROM likes WHERE id = $1`, [id]);

  if (!rowCount) {
    return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
  }

  res.status(204).send();
};


