import pool from "../configs/database.config.js";


export const getAllPosts = async (req, res) => {
  const { limit = 10, page = 1, search, sortField = "id", sortOrder = "asc" } = req.query;

  const offset = (page - 1) * limit;

  const SORTABLE_FIELDS = ["id", "name", "email", "phone"];
  const SORT_ORDERS = ["asc", "desc"];

  if (!SORTABLE_FIELDS.includes(sortField)) {
    return res.status(400).json({
      success: false,
      message: `Faqat ${SORTABLE_FIELDS.join(", ")} bo'yicha tartiblash mumkin`,
    });
  }

  if (!SORT_ORDERS.includes(sortOrder.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: `sortOrder faqat "asc" yoki "desc" bo'lishi mumkin`,
    });
  }

  const params = [];
  let whereClause = "";

  if (search) {
    params.push(`%${search}%`);
    whereClause = `WHERE name ILIKE $${params.length} OR email ILIKE $${params.length}`;
  }

  const countQuery = `SELECT COUNT(*) FROM posts ${whereClause}`;
  const { rows: countRows } = await pool.query(countQuery, params);
  const totalCount = Number(countRows[0].count);

  params.push(Number(limit), Number(offset));
  const dataQuery = `
    SELECT * FROM posts
    ${whereClause}
    ORDER BY ${sortField} ${sortOrder.toUpperCase()}
    LIMIT $${params.length - 1} OFFSET $${params.length}
  `;

  const { rows: posts
   } = await pool.query(dataQuery, params);

  res.json({
    success: true,
    page: Number(page),
    limit: Number(limit),
    totalCount,
    totalPages: Math.ceil(totalCount / limit),
    data: posts,
  });
};

// POST /api/post
export const createPosts = async (req, res) => {
  const { name, phone, email } = req.body;

  const { rows } = await pool.query(
    `INSERT INTO posts (name, phone, email) VALUES ($1, $2, $3) RETURNING *;`,
    [name, phone, email]
  );

  res.status(201).json({ success: true, data: rows[0] });
};

// GET /api/posts
//:id
export const getOnePosts = async (req, res) => {
  const { id } = req.params;

  const { rowCount } = await pool.query(`SELECT * FROM posts WHERE id = $1`, [id]);

  if (!rowCount) {
    return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
  }

  res.status(204).send();
};
// PUT /api/posts
//:id
export const updatePosts = async (req, res) => {
  const { id } = req.params;
  const { name, phone, email } = req.body;

  const { rowCount } = await pool.query(
    `UPDATE posts SET name = $1, phone = $2, email = $3 WHERE id = $4`,
    [name, phone, email, id]
  );

  if (!rowCount) {
    return res.status(404).json({ success: false, message: "posts topilmadi topilmadi" });
  }

  res.status(204).send();
};

// DELETE /api/posts
//:id
export const delatePosts = async (req, res) => {
  const { id } = req.params;

  const { rowCount } = await pool.query(`DELETE FROM posts WHERE id = $1`, [id]);

  if (!rowCount) {
    return res.status(404).json({ success: false, message: "Foydalanuvchi topilmadi" });
  }

  res.status(204).send();
};