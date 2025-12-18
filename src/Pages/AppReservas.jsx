import React from 'react';
import SistemaReservasConAuth from '../components/SistemaReservasConAuth';


import { Auth0ProviderWithNavigate } from '../auth/Auth0Provider';

function AppReservas() {
  return (

      <Auth0ProviderWithNavigate>
        <SistemaReservasConAuth />
      </Auth0ProviderWithNavigate>

  );
}

export default AppReservas;