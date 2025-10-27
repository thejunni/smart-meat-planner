import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table, Button, Modal, ModalHeader, ModalBody, ModalFooter,
  Form, FormGroup, Label, Input, Spinner
} from 'reactstrap';

export default function IngredientList() {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', unit: '', price: '' });
  const [saving, setSaving] = useState(false);

  const toggle = () => setModal(!modal);

  const fetchIngredients = async () => {
    setLoading(true);
    const res = await axios.get('/api/ingredients');
    setIngredients(res.data);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.post('/api/ingredients', form);
      setForm({ name: '', unit: '', price: '' });
      toggle();
      fetchIngredients();
    } catch (error) {
      alert('Gagal menambahkan ingredient. Pastikan nama unik.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus bahan ini?')) return;
    await axios.delete(`/api/ingredients/${id}`);
    fetchIngredients();
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Daftar Bahan (Ingredients)</h4>
        <Button color="success" onClick={toggle}>+ Tambah Bahan</Button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner color="primary" /> Memuat data...
        </div>
      ) : (
        <Table hover bordered responsive>
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Nama Bahan</th>
              <th>Satuan</th>
              <th>Harga</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted">Belum ada data bahan</td>
              </tr>
            ) : (
              ingredients.map((ing, i) => (
                <tr key={ing.id}>
                  <td>{i + 1}</td>
                  <td>{ing.name}</td>
                  <td>{ing.unit || '-'}</td>
                  <td>{ing.price ? `Rp${parseInt(ing.price).toLocaleString()}` : '-'}</td>
                  <td className="text-center">
                    <Button color="danger" size="sm" onClick={() => handleDelete(ing.id)}>
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}

      {/* Modal Tambah */}
      <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Tambah Ingredient</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Nama Bahan</Label>
              <Input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Contoh: Telur"
              />
            </FormGroup>
            <FormGroup>
              <Label>Satuan</Label>
              <Input
                value={form.unit}
                onChange={e => setForm({ ...form, unit: e.target.value })}
                placeholder="Contoh: butir, gram, ml"
              />
            </FormGroup>
            <FormGroup>
              <Label>Harga (opsional)</Label>
              <Input
                type="number"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                placeholder="Contoh: 2500"
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggle}>Batal</Button>
          <Button color="primary" onClick={handleSubmit} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
