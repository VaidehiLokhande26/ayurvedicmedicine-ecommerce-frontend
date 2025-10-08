import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css'
import { AuthProvider } from './context/AuthContext';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import AddProduct from './components/products/AddProduct';
import PrivateRoute from './components/common/PrivateRoute';
import EditProduct from './components/products/EditProduct';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProductListPage from './pages/ProductListPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetails from './components/products/ProductDetails';
import CartPage from './pages/CartPage';
import OrderPage from './pages/OrderPage';
import ProfilePage from './pages/ProfilePage';
const App = () => {
    return (
        
            <Router>
                <AuthProvider>
                <div className="d-flex-column min-vh-100">
                    <Navbar />
                    <main className="flex-grow-1">
                        <Routes>
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={

                                <RegisterPage />

                            } />
                            <Route path="/home" element={<HomePage />} />
                            <Route path="/create-product"
                                element={<PrivateRoute>
                                    <AddProduct />
                                </PrivateRoute>
                                }
                            />
                            <Route path="/product" element={<ProductsPage/>
                            }
                            />
                            <Route path="/products/:id" element={<ProductDetails/>}/>
                            <Route
                                path="/product-update/:id"
                                element={
                                    <PrivateRoute>
                                        {/*private is used for login check   */}
                                        <EditProduct />
                                    </PrivateRoute>
                                }
                            />
                            <Route
                            path="/carts"element={
                                <PrivateRoute>
                                    <CartPage/>
                                </PrivateRoute>
                                }
                                />
                             <Route
                            path="/order-history"element={
                                <PrivateRoute>
                                    <OrderPage/>
                                </PrivateRoute>
                                }
                                />
                    
                            <Route
                                path="/products"
                                element={<PrivateRoute>
                                    <ProductListPage/>
                                </PrivateRoute>
                                }
                                />
                                <Route
                                path="/profile"
                                element={<PrivateRoute><ProfilePage/></PrivateRoute>                                  
                                }
                                />
                        </Routes>
                    </main>
                </div>
                  <div className="d-flex-column min-vh-100" >
                <Footer />
            </div>
                </AuthProvider>
            </Router>

    )
}

export default App;