import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, Button } from 'reactstrap';

export default function ShoppingList() {
  const { id } = useParams();
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await axios.get(`/api/shopping-lists/${id}`);
    setItems(res.data);
  };

  const generateList = async () => {
    await axios.post(`/api/shopping-lists/${id}/generate`);
    fetchItems();
  };

  const markPurchased = async (itemId) => {
    await axios.patch(`/api/shopping-lists/${itemId}/purchased`);
    fetchItems();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div>
      <h4>Shopping List</h4>
      <Button color="info" className="mb-3" onClick={generateList}>Generate from Meal Plan</Button>

      <Table bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i, idx) => (
            <tr key={i.id}>
              <td>{idx + 1}</td>
              <td>{i.item_name}</td>
              <td>{i.total_quantity} {i.unit}</td>
              <td>{i.purchased ? '✅ Done' : '🕓 Pending'}</td>
              <td>
                {!i.purchased && (
                  <Button color="success" size="sm" onClick={() => markPurchased(i.id)}>
                    Mark Purchased
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
