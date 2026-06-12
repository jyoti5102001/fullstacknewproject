import './App.css';
import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import MyPosts from './pages/MyPosts';
import PrivateRoute from './routes/PrivateRoute';

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />

      <Route
        path="/create"
        element={
          <PrivateRoute>
            <CreatePost />
          </PrivateRoute>
        }
      />

      <Route
        path="/myposts"
        element={
          <PrivateRoute>
            <MyPosts />
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;