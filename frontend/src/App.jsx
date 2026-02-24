import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Registration from './Component/Auth/Registration';
import Login from './Component/Auth/Login';
import Profile from './Component/Auth/Profile';
import './App.css';
import ResetPassword from './Component/Auth/ForgetPass';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register/:token" element={<Registration />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Login />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </Router>
  );
}

export default App;
