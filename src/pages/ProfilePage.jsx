import { useState, useContext, useEffect } from 'react';
// For navigation purpose using react-router-dom package
import { useNavigate } from 'react-router-dom';
// react-icons/fa package for icons
import { FaUser, FaEnvelope, FaSave, FaSpinner } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import '../styles/LoginPage.css'; // Reusing styles for consistency
import Navbar from '../components/common/Navbar';

/**
 * @description This component provides a professional, animated,
 * and user-friendly profile page UI. It allows users to view and
 * update their profile information with modern design principles.
 */
const ProfilePage = () => {
  // State management for profile inputs, errors, and loading status.
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Accessing user data and update function from context
  const { user, updateProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  // Populate initial data
  useEffect(() => {
    if (user) {
      setEmail(user.email || '');
    }
  }, [user]);

  /**
   * @description Handles the form submission for profile update.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await updateProfile({ name, email });
      navigate('/home'); // Redirect after successful update
    } catch (err) {
      console.error(err);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container d-flex flex-column justify-content-center align-items-center vh-100 position-relative text-white overflow-hidden">
      {/* Dynamic Floating Shapes Background */}
      <div className="animated-shapes"></div>
      {/* Profile Card */}
      <div className="login-panel p-5 rounded-4 shadow-lg animate__fadeInUp">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-1 text-primary">Profile</h2>
          <p className="text-muted">Update your account information</p>
        </div>
        {/* Error message display */}
        {error && (
          <div className="alert alert-danger animate__shake" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* Email Input Field */}
          <div className="form-group mb-4">
            <div className="input-group input-group-lg">
              <span className="input-group-text"><FaEnvelope /></span>
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          {/* Submit Button with Loading State */}
          <div className="d-grid mt-4">
            <button
              type="submit"
              className="btn btn-success btn-lg rounded-pill fw-bold login-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner me-2" />
                  <span className="ms-2">Saving...</span>
                </>
              ) : (
                <>
                  <FaSave className="me-2" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;