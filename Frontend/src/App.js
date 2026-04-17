import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { LoginPage } from "./components/LoginPage";
import { AdminPage } from "./components/AdminPage";
import { AdminLogin } from "./components/AdminLogin";

import { useState } from "react";

function App() {
  const [responses, setResponses] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const addResponse = (data) => {
    setResponses((prev) => [...prev, data]);
  };

  const deleteResponse = (index) => {
    setResponses((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <Header />
      <Routes>

        <Route
          path="/"
          element={<LoginPage addResponse={addResponse} />}
        />

        <Route
          path="/admin"
          element={
            isAdminLoggedIn ? (
              <AdminPage
                responses={responses}
                deleteResponse={deleteResponse}/>
            ) : (
              <AdminLogin onLogin={setIsAdminLoggedIn} />
            )
          }/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;