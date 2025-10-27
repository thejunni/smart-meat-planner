import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Modal, ModalHeader, ModalBody, Form, FormGroup, Label, Input } from 'reactstrap';

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', instructions: '' });

  const toggle = () => setModal(!modal);

  const fetchRecipes = async () => {
    const res = await axios.get('/api/recipes');
    setRecipes(res.data);
  };

  const fetchIngredients = async () => {
    const res = await axios.get('/api/ingredients');
    setIngredients(res.data);
  };

  const handleIngredientChange = (id, checked) => {
    if (checked) setSelectedIngredients([...selectedIngredients, { id, quantity: 1 }]);
    else setSelectedIngredients(selectedIngredients.filter(i => i.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, ingredients: selectedIngredients };
    await axios.post('/api/recipes', payload);
    fetchRecipes();
    toggle();
  };

  useEffect(() => {
    fetchRecipes();
    fetchIngredients();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Recipes</h4>
        <Button color="primary" onClick={toggle}>+ Add Recipe</Button>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Ingredients</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((r, idx) => (
            <tr key={r.id}>
              <td>{idx + 1}</td>
              <td>{r.title}</td>
              <td>{r.ingredients.map(i => i.name).join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Add Recipe</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Title</Label>
              <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </FormGroup>
            <FormGroup>
              <Label>Description</Label>
              <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </FormGroup>
            <FormGroup>
              <Label>Instructions</Label>
              <Input type="textarea" value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })} />
            </FormGroup>

            <FormGroup>
              <Label>Ingredients</Label>
              <div className="border p-2 rounded" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {ingredients.map(ing => (
                  <div key={ing.id} className="form-check">
                    <Input
                      type="checkbox"
                      className="form-check-input"
                      id={`ing-${ing.id}`}
                      onChange={e => handleIngredientChange(ing.id, e.target.checked)}
                    />
                    <Label className="form-check-label" htmlFor={`ing-${ing.id}`}>
                      {ing.name} ({ing.unit || '-'})
                    </Label>
                  </div>
                ))}
              </div>
            </FormGroup>

            <Button color="success" type="submit" className="mt-2 w-100">Save</Button>
          </Form>
        </ModalBody>
      </Modal>
    </div>
  );
}
