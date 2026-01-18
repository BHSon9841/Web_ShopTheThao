import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import LoginPage from "./components/login/LoginPage";
import Detail from "./components/detail/Detail";
import Register from "./components/login/Register";
import Cart from "./components/cart/Cart";
import Account from "./components/account/Account";
import Address from "./components/account/address/Address";
import Add from "./components/account/address/add/Add";
import Point from "./components/account/point/Point";
import History from "./components/account/history/History";
import List from "./components/list/List";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/address" element={< Address />} />
        <Route path="/account/address/add" element={< Add />} />
        <Route path="/account/point" element={< Point />} />
        <Route path="/account/history" element={< History />} />
        <Route path="/list" element={< List />} />
      </Routes>
    </div>
  );
}

export default App;
