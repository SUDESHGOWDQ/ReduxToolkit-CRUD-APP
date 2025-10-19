import React, { useEffect, useCallback } from 'react';
import Button from '../../UI Components/Button/Button';
import { useSelector, useDispatch } from 'react-redux';
import { fetchData, DeleteData } from '../../feature/DataSlice';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash } from 'react-icons/fa';
import './Home.css';
import { toast } from 'react-toastify';

const Home = () => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchData());
  });


  const handleDelete = useCallback(
    (id) => {
      dispatch(DeleteData(id));
      toast.success('Deleted successfully!');
    },
    [dispatch]
  );


  return (
    <div className="home-container">
      <div className="table-scroll">
        <table className="data-table">
        <thead>
          <tr>
            <th className="table-header">Name</th>
            <th className="table-header">Age</th>
            <th className="table-header">Email</th>
            <th className="table-header">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((item, index) => (
              <tr key={index} className="table-row">
                <td className="table-cell">{item.name}</td>
                <td className="table-cell">{item.age}</td>
                <td className="table-cell">{item.email}</td>
                <td className="table-cell">
                  <Link to={`/edit/${item.id}`}>
                    <Button className="btn edit-btn" title="Edit">
                      <FaEdit style={{ marginRight: '4px', verticalAlign: 'middle' }} />Edit
                    </Button>
                  </Link>
                  <Button className="btn delete-btn" title="Delete" onClick={()=>handleDelete(item.id)}>
                    <FaTrash style={{ marginRight: '4px', verticalAlign: 'middle' }} />Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">No data available.</td>
            </tr>
          )}
        </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
