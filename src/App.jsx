import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BudgetProvider } from "./context/BudgetContext";
import HomePage from "./pages/HomePage";
import About from './pages/About';
import Products from './pages/Products';
import DefaultLayout from './layouts/DefaultLayout';
import ProductsDetails from './pages/ProductsDetails';

function App() {
  return <BudgetProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="" Component={HomePage} />
          <Route path="/about" Component={About} />
          <Route path="/products" Component={Products} />
          <Route path="/products/:id" Component={ProductsDetails} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ BudgetProvider>
}

export default App