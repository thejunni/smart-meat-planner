import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input } from 'reactstrap';
import { Link } from 'react-router-dom';

export default function MealPlanList() {
  const [plans, setPlans] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', start_date: '', end_date: '' });

  const toggle = () => setModal(!modal);

  const fetchPlans = async () => {
    const res = await axios.get('/api/meal-plans');
    setPlans(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/meal-plans', form);
    fetchPlans();
    toggle();
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Meal Plans</h4>
        <Button color="primary" onClick={toggle}>+ Add Meal Plan</Button>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Duration</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p, idx) => (
            <tr key={p.id}>
              <td>{idx + 1}</td>
              <td>{p.name}</td>
              <td>{p.start_date} → {p.end_date}</td>
              <td>
                <Button tag={Link} to={`/shopping-list/${p.id}`} color="success" size="sm">🛒 View List</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Add Meal Plan</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Name</Label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </FormGroup>
            <FormGroup>
              <Label>Start Date</Label>
              <Input type="date" value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} />
            </FormGroup>
            <FormGroup>
              <Label>End Date</Label>
              <Input type="date" value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} />
            </FormGroup>
            <Button color="success" type="submit" className="mt-2 w-100">Save</Button>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
}
