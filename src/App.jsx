import React, { useEffect, useState } from "react";
import AppRoutes from "./routes/AppRoutes.jsx";
import Loader from "./components/loader/Loader.jsx"


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return <AppRoutes />;
}

export default App;
