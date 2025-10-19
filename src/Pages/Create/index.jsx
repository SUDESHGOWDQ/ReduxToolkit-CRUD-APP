import React, { useState, useCallback } from 'react';
import Input from '../../UI Components/Input/Input';
import Button from '../../UI Components/Button/Button';
import { useDispatch } from 'react-redux';
import { AddData } from '../../feature/DataSlice';
import { useNavigate } from 'react-router-dom';
import './index.css';
import { toast } from 'react-toastify';

const Index = () => {
	const[user,setUser] = useState({name:'',age:"",email:''});
	const dispatch = useDispatch();
	const navigate = useNavigate();



		const handleSubmit = useCallback(
			(e) => {
				e.preventDefault();
				dispatch(AddData(user));
				toast.success('User created successfully!');
				navigate('/');
			},
			[dispatch, user, navigate]
		);

  return (
    <div className='create'>
			<form className='createForm' onSubmit={handleSubmit}>
			      <h2>create User</h2>
				<Input
					type="text"
					name="name"
					value={user.name}
					onChange={(e) => setUser({ ...user, [e.target.name]: e.target.value })}
					placeholder='Enter name'
					required
				/>
				<Input
					type="number"
					name="age"
					value={user.age}
					onChange={(e) => setUser({ ...user, [e.target.name]: e.target.value })}
					placeholder='Enter age'
					required
				/>
				<Input
					type="email"
					name="email"
					value={user.email}
					onChange={(e) => setUser({ ...user, [e.target.name]: e.target.value })}
					placeholder='Enter email'
					required
				/>
				<Button type='submit'>Create Post</Button>
			</form>
    </div>
  );
};

export default Index;
