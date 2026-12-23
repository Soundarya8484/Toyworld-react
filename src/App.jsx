import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './Routers/AppRoutes';

export default function App(){
 return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
