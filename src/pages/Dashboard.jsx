import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const res = await axios.get('https://goticketz-server.onrender.com/api/tickets/my-tickets', { withCredentials: true });
                setTickets(res.data);
            } catch (error) {
                console.error('Error fetching tickets:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTickets();
    }, []);

    const handleCancel = async (ticketId) => {
        if (!window.confirm('Are you sure you want to cancel this ticket?')) return;
        try {
            await axios.post(`https://goticketz-server.onrender.com/api/tickets/cancel/${ticketId}`, {}, { withCredentials: true });
            toast.success('Ticket cancelled successfully');
            // Refresh tickets
            setTickets(tickets.map(t => t._id === ticketId ? { ...t, status: 'cancelled' } : t));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error cancelling ticket');
        }
    };

    if (loading) return <div>Loading dashboard...</div>;

    return (
        <div>
            <h1>My Dashboard</h1>
            <h2>My Tickets</h2>
            {tickets.length === 0 ? (
                <p>No tickets booked yet.</p>
            ) : (
                <div className="ticket-list">
                    {tickets.map(ticket => (
                        <div key={ticket._id} className="ticket-item">
                            <h3>{ticket.eventId?.title || 'Unknown Event'}</h3>
                            <p>Status: {ticket.status}</p>
                            <p>Seats: {ticket.seatCount}</p>
                            <p>Booked on: {new Date(ticket.bookingDate).toLocaleDateString()}</p>
                            {ticket.status !== 'cancelled' && (
                                <button onClick={() => handleCancel(ticket._id)} className="btn-secondary">Cancel Booking</button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
