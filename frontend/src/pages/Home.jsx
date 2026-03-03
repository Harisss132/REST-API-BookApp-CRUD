import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Form, Pagination } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const [bukus, setBukus] = useState([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const navigate = useNavigate();

  async function getBukus() {
    const res = await axios.get('http://localhost:4000/buku', {
      params: {
        search: query,
        page: page
      },
    });
    setBukus(res.data.data || []);
    setPagination(res.data.pagination)
  }

  async function deleteBuku(id) {
    if (confirm('Yakin ingin menghapus buku ini?')) {
      await axios.delete(`http://localhost:4000/buku/${id}`);
      getBukus();
    }
  }

  useEffect(function () {
    getBukus();
  }, [query, page]);

  return (
    <div>
      <h3>Data Buku</h3>

      <div className="d-flex align-items-center gap-3 mb-3">
        <Form.Control
          placeholder="Masukan nama buku/deskripsi untuk mencari..."
          value={query}
          onChange={function (e) {
            setQuery(e.target.value);
            setPage(1)
          }}
        />
        <Button
          onClick={function () {
            navigate('/add');
          }}
          className="flex-shrink-0"
        >
          Tambah Buku
        </Button>
      </div>

      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Buku</th>
            <th>Author</th>
            <th>Deskripsi</th>
            <th>Tanggal Publish</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {bukus.map(function (b, i) {
            return (
              <tr key={b.id}>
                <td>{(page - 1) * (pagination?.limit || 4) + i + 1}</td>
                <td>{b.book_name}</td>
                <td>{b.author}</td>
                <td>{b.description}</td>
                <td>{new Date(b.publish_date).toLocaleDateString('id-ID')}</td>
                <td>
                  <Link to={`/edit/${b.id}`} className="btn btn-warning btn-sm me-2">
                    Edit
                  </Link>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={function () {
                      deleteBuku(b.id);
                    }}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      {pagination && pagination.totalPage > 1 && (
        <Pagination className='mt-3'>
          <Pagination.Prev
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          />
        
        {[...Array(pagination.totalPage)].map((_, i) => (
          <Pagination.Item
            key={i}
            active={page === i + 1}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next 
        disabled={page === pagination.totalPage}
        onClick={() => setPage(page + 1)}
        />
        </Pagination>
      )}
    </div>
  );
}

export default HomePage;
