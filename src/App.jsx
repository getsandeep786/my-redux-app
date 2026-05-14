import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import CustomerDetail from "./components/CustomerDetail";
import './App.css'

function App() {

  return (
    <>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/customers/:id" element={<CustomerDetail />} />
    </Routes>
    </>
  )
};

export default App
