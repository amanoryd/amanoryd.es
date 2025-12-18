import React from 'react';
import { Outlet } from 'react-router-dom';
import { Auth0ProviderWithNavigate } from './auth/Auth0Provider';

const Layout = () => {
  return (
    <Auth0ProviderWithNavigate>
      <Outlet />
    </Auth0ProviderWithNavigate>
  );
};

export default Layout;
