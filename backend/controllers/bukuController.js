const pool = require('../config/db');

exports.getAllBuku = async (req, res) => {
  try {
    const search = req.query.search || '';
    const page = parseInt(req.query.page || 1);
    const limit = 4;
    const offset = (page - 1) * limit;

    let where = '';
    let params = [];

    if (search) {
      where = 'WHERE book_name LIKE ? OR description LIKE ?';
      params.push(`%${search}%`, `%${search}%`);
    }

    //untuk ambil data
    const [rows] = await pool.query(
      `
        SELECT *
        FROM books
        ${where}
        ORDER BY id DESC
        LIMIT ? OFFSET ?
        `,
      [...params, limit, offset],
    );

    //hitung total data buat pagination

    const [countRows] = await pool.query(
      `
        SELECT COUNT(*) AS total
        FROM books
        ${where}
        `,
      params,
    );

    const totalData = countRows[0].total;
    const totalPage = Math.ceil(totalData / limit);

    return res.json({
      data: rows,
      pagination: {
        page,
        limit,
        totalData,
        totalPage,
      },
    });
  } catch (error) {
    console.error('Gagal mendapatkan data buku', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.getBukuById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        message: 'Buku tidak ditemukan',
      });
    }
    return res.json(rows[0]);
  } catch (error) {
    console.error('Gagal mendapatkan data buku', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.createBuku = async (req, res) => {
  const { book_name, author, description, publish_date } = req.body;
  try {
    const [result] = await pool.query('INSERT INTO books (book_name, author, description, publish_date) VALUES (?, ?, ?, ?)', [book_name, author, description, publish_date]);

    // only select the newly created record using its id
    const [data] = await pool.query('SELECT * FROM books WHERE id = ?', [result.insertId]);
    return res.status(201).json({
      message: 'Buku berhasil di buat',
      data: data[0],
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: `Kombinasi nama buku dan author sudah ada`,
      });
    }
    console.error('Gagal membuat data buku', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.updateBuku = async (req, res) => {
  const { id } = req.params;
  const { description } = req.body;
  try {
    const [result] = await pool.query('UPDATE books SET description = ? WHERE id = ?', [description, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Buku tidak ditemukan',
      });
    }
    return res.json({ message: 'Buku berhasil di perbarui' });
  } catch (error) {
    console.error('Gagal memperbarui data buku', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.deleteBuku = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM books WHERE id=?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Buku tidak ditemukan',
      });
    }
    return res.json({ message: 'Buku berhasil di hapus' });
  } catch (error) {
    console.error('Gagal menghapus data buku', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
