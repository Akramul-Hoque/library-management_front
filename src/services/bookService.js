const API_BASE_URL = 'http://localhost:8080/api';

// In a real application, you would get this token from authentication
// For now, we'll use the token provided in the task
const getAuthToken = () => {
  // This would normally come from local storage or context after login
  return localStorage.getItem('authToken') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjozLCJyb2xlIjoiQURNSU4iLCJleHAiOjE3NTQyODQwODQsImlhdCI6MTc1NDE5NzY4NH0.-fTRt0NyrkWHTDyzUu30Nf3LXkcu9cqG72KKakkfNKo';
};

export const fetchBooks = async () => {
  try {
    const token = getAuthToken();
    
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/books`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token might be expired, clear it
        localStorage.removeItem('authToken');
        throw new Error('Authentication failed. Please log in again.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data; // Return the books array
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};
