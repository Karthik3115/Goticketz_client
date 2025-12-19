import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        price: '',
        image: '',
        seats: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://goticketz-server.onrender.com/api/events', formData, { withCredentials: true });
            toast.success('Event created successfully');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error creating event');
        }
    };

    return (
        <div className="create-event-container">
            <h1>Create New Event</h1>
            <form onSubmit={handleSubmit}>
                <input name="title" placeholder="Title" onChange={handleChange} required />
                <textarea name="description" placeholder="Description" onChange={handleChange} required />
                <input name="date" type="date" onChange={handleChange} required />
                <input name="location" placeholder="Location" onChange={handleChange} required />
                <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
                <input name="image" placeholder="Image URL" onChange={handleChange} />
                <input name="seats" type="number" placeholder="Total Seats" onChange={handleChange} required />
                <button type="submit" className="btn-primary">Create Event</button>
            </form>
        </div>
    );
};

export default CreateEvent;
