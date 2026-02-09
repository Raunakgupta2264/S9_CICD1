import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaSave, FaMapMarkerAlt, FaPhone, FaEnvelope, FaEdit, FaShoppingBag, FaHeart, FaBox } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../styles/Profile.css';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [saved, setSaved] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        pincode: ''
    });

    // Load profile from localStorage
    useEffect(() => {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            setFormData(JSON.parse(savedProfile));
        } else if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || ''
            }));
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        localStorage.setItem('userProfile', JSON.stringify(formData));
        setIsEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="profile-avatar">
                    <FaUser />
                </div>
                <div className="profile-info">
                    <h1>{formData.name || 'Guest User'}</h1>
                    <p>{formData.email || 'No email set'}</p>
                </div>
            </div>

            <div className="profile-content">
                {/* Quick Stats */}
                <div className="profile-stats">
                    <Link to="/orders" className="stat-card">
                        <FaBox className="stat-icon" />
                        <span className="stat-label">My Orders</span>
                    </Link>
                    <Link to="/wishlist" className="stat-card">
                        <FaHeart className="stat-icon" />
                        <span className="stat-label">Wishlist</span>
                    </Link>
                    <Link to="/cart" className="stat-card">
                        <FaShoppingBag className="stat-icon" />
                        <span className="stat-label">Cart</span>
                    </Link>
                </div>

                {/* Profile Form */}
                <div className="profile-form-card">
                    <div className="form-header">
                        <h2>Personal Information</h2>
                        {!isEditing && (
                            <button className="edit-btn" onClick={() => setIsEditing(true)}>
                                <FaEdit /> Edit
                            </button>
                        )}
                    </div>

                    {saved && (
                        <div className="save-success">
                            ✓ Profile saved successfully!
                        </div>
                    )}

                    <form onSubmit={handleSave}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label><FaUser /> Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className="form-group">
                                <label><FaEnvelope /> Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="form-group">
                                <label><FaPhone /> Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter phone number"
                                />
                            </div>

                            <div className="form-group">
                                <label><FaMapMarkerAlt /> City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter your city"
                                />
                            </div>

                            <div className="form-group full-width">
                                <label><FaMapMarkerAlt /> Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter your full address"
                                    rows="3"
                                />
                            </div>

                            <div className="form-group">
                                <label>PIN Code</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    placeholder="Enter PIN code"
                                    maxLength="6"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="form-actions">
                                <button type="submit" className="save-btn">
                                    <FaSave /> Save Changes
                                </button>
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setIsEditing(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
