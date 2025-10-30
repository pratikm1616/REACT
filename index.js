import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import { RouterProvider } from 'react-router-dom';
import router from './mainRouting/Routing';
import MainDashboardComp from './layout/MainDashbordComp';
import ClickcounterComp from './component/ClickcounterComp';
import ListComp from './component/ListComp';
// import MainDashboardComp from './component/MainDashbordComp';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>  
    <App />
    {/* <RouterProvider router={router} /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
