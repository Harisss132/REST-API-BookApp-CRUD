import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import BukuForm from '../components/BukuForm';
import { Card } from 'react-bootstrap';

function AddBuku() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');

  async function handleAdd(data) {
    try {
      setApiError('');

      await axios.post('http://localhost:4000/buku', data);
      navigate('/');
    } catch (error) {
      if(error.response?.data?.message) {
        setApiError(error.response.data.message)
      } else {
        setApiError('Terjadi kesalahan server')
      }
    }
  }

  return (
    <Card>
      <div className='ms-3 me-3 mt-3 mb-3'>
        <h3>Tambah Buku</h3>
        <BukuForm onSubmit={handleAdd} buttonText={'Tambah Buku'} apiError={apiError}/>
      </div>
    </Card>
  );
}

export default AddBuku;