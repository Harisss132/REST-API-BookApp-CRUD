import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import BukuForm from '../components/BukuForm';
import { Card } from 'react-bootstrap';

function EditBuku() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [buku, setBuku] = useState(null);

  useEffect(
    function () {
      axios.get(`http://localhost:4000/buku/${id}`).then(function (res) {
        const bukuData = res.data;
        if (bukuData.publish_date) {
          bukuData.publish_date = new Date(bukuData.publish_date).toISOString().slice(0, 10);
        }
        setBuku(bukuData);
      });
    },
    [id],
  );

  async function handleUpdate(data) {
    await axios.patch(`http://localhost:4000/buku/${id}`, { description: data.description });
    navigate('/');
  }

  if (!buku) return <p>Loading...</p>;

  return (
    <Card>
      <div className="ms-3 me-3 mt-3 mb-3">
        <h3>Edit Buku</h3>
        <BukuForm initialData={buku} onSubmit={handleUpdate} buttonText={'Simpan Perubahan'} />
      </div>
    </Card>
  );
}

export default EditBuku;
