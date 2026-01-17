import Homepage from './pages/Homepage'
import Login from "./pages/Login"
import Profile from "./pages/Profile"
import ProductDetail from "./pages/ProductDetail"
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import ProtectedRoute from "./route/ProtectedRoute"


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product-detail/:id" element=
        {
          <ProtectedRoute>
              <ProductDetail />
          </ProtectedRoute>
        } />
        <Route 
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
