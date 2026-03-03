exports.validateCreateBuku = (req, res, next) => {
  const { book_name, author, description, publish_date } = req.body;

  if (!book_name || !author || !publish_date) {
    return res.status(400).json({
      message: 'nama buku, author, dan publish date tidak boleh kosong',
    });
  }

  if (book_name.length > 150) {
    return res.status(400).json({
      message: 'nama buku maksimal 150 karakter',
    });
  }

  if (author.length > 150) {
    return res.status(400).json({
      message: 'author maksimal 150 karakter',
    });
  }

  if (isNaN(new Date(publish_date).getTime())) {
    return res.status(400).json({
      message: 'publish date harus tanggal yang valid',
    });
  }

  next();
};

exports.validateUpdateBuku = (req, res, next) => {
  const { book_name, author, description, publish_date } = req.body;

  if (description === undefined) {
    return res.status(400).json({
      message: 'deskripsi wajib diisi',
    });
  }

  if (book_name !== undefined || author !== undefined || publish_date !== undefined) {
    return res.status(400).json({
      message: 'Hanya field deskripsi yang boleh di update',
    });
  }

  next();
};
