import { useState,useEffect } from 'react'
import './App.css'
import Home from './home'
import DemoLogin from './components/demologin';


function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem("demo_token");
    if (token) setLoggedIn(true);
  }, []);

  return (
    <div className='bg-[radial-gradient(circle,_rgba(238,174,202,1)_0%,_rgba(148,187,233,1)_100%)]'>
      {loggedIn ? (
        <Home />
      ) : (
        <DemoLogin onSuccess={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App
