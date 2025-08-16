import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NavigationBar from './components/navigation/NavigationBar';
import ParserContainer from './components/parser/ParserContainer';
import AboutContainer from './components/about/AboutContainer';
import ContributeContainer from './components/contribute/ContributeContainer';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <NavigationBar />,
    children: [
      {
        index: true,
        element: <ParserContainer />,
      },
      {
        path: 'about',
        element: <AboutContainer />,
      },
      {
        path: 'contribute',
        element: <ContributeContainer />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
