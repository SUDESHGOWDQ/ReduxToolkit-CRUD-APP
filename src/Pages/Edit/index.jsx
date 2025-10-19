import React, { useState, useEffect, useCallback } from 'react';
import Input from '../../UI Components/Input/Input';
import Button from '../../UI Components/Button/Button';
import { useDispatch } from 'react-redux';
import { EditData, GetUser } from '../../feature/DataSlice';
import { useNavigate, useParams } from 'react-router-dom';
import './index.css';
import { toast } from 'react-toastify';

const Index = () => {
	const [user, setUser] = useState({ name: '', age: '', email: '' });
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const {id} = useParams();

	
	useEffect(() => {
		dispatch(GetUser(id)).then((response) => {
			setUser(response.payload);
		});
	}, [id]);


		const handleSubmit = useCallback(
			(e) => {
				e.preventDefault();
				dispatch(EditData({ ...user, id }));
				toast.success('User updated successfully!');
				navigate('/');
			},
			[dispatch, user, id, navigate]
		);

  return (
    <div className='create'>
			<form className='createForm' onSubmit={handleSubmit}>
			   	<h2>Edit User</h2>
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
				<Button type='submit'>Update User</Button>
			</form>
    </div>
  );
};

export default Index;
