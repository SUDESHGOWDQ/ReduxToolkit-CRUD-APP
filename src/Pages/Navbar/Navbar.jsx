import React from 'react';
import Button from '../../UI Components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { FaUserPlus, FaHome } from 'react-icons/fa';
import './Navbar.css'; 

const Navbar = () => {
  const navigate = useNavigate();

  const handleAddUser = () => {
    navigate('/create');
  };

  return (
    <div className='navbar'>
      <div className='navbar-left'>
        <FaHome style={{ marginRight: '8px', verticalAlign: 'middle' }} />
        <h2 style={{ display: 'inline', verticalAlign: 'middle' }}>My Redux CRUD App</h2>
      </div>
      <div className='navbar-right'>
        <Button onClick={handleAddUser} className='add-user-btn'>
          <FaUserPlus style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Add User
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
