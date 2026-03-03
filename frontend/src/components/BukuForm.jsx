import React, { useEffect } from 'react';
import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';

function BukuForm({ initialData, onSubmit, buttonText, apiError }) {
  const [form, setForm] = useState({
    book_name: '',
    author: '',
    description: '',
    publish_date: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(
    function () {
      if (initialData) {
        setForm(initialData);
      }
    },
    [initialData],
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};

    const isEdit = !!initialData?.id;

    if(isEdit){
        if(
            form.book_name !== initialData.book_name ||
            form.author !== initialData.author ||
            form.publish_date !== initialData.publish_date
        ) {
            newErrors.form = 'Saat edit, hanya deksripsi yang boleh di ubah'
        }
    }

    if (!form.book_name || form.book_name.trim() === '') {
      newErrors.book_name = 'Nama buku tidak boleh kosong';
    }

    if (!form.author || form.author.trim() === '') {
      newErrors.author = 'Author tidak boleh kosong';
    }

    if (!form.publish_date) {
      newErrors.publish_date = 'Publish tidak boleh kosong';
    } else if(isNaN(new Date(form.publish_date).getTime())) {
        newErrors.publish_date = 'Publish date tidak valid'
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }
  return (
    <Form onSubmit={handleSubmit}>
        {apiError && (
          <Alert variant='danger' className='mb-3'>
            {apiError}
          </Alert>
        )}
        
        {errors.form && (
            <Alert variant='danger' className='mb-3'>
                {errors.form}
            </Alert>
        )}
      <Form.Group className="mb-3">
        <Form.Label>Nama Buku</Form.Label>
        <Form.Control name="book_name" type="text" value={form.book_name} onChange={handleChange} isInvalid={!!errors.book_name} />
        {errors.book_name && <Form.Control.Feedback type="invalid">{errors.book_name}</Form.Control.Feedback>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>author</Form.Label>
        <Form.Control name="author" type="text" value={form.author} onChange={handleChange} isInvalid={!!errors.author} />
        {errors.author && <Form.Control.Feedback type="invalid">{errors.author}</Form.Control.Feedback>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Waktu Publish</Form.Label>
        <Form.Control name="publish_date" type="date" value={form.publish_date} onChange={handleChange} isInvalid={!!errors.publish_date} /> {errors.publish_date && <Form.Control.Feedback type='invalid'>{errors.publish_date}</Form.Control.Feedback>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>deskripsi</Form.Label>
        <Form.Control name="description" as="textarea" rows={3} value={form.description} onChange={handleChange} />
      </Form.Group>

      <Button variant="primary" type="submit">
        {buttonText}
      </Button>
    </Form>
  );
}

export default BukuForm;
