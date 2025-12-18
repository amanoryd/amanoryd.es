import React from "react";
import SistemaReservasConAuth from "../components/SistemaReservasConAuth";
import { Auth0ProviderSimple } from "./auth/Auth0Provider";

function Reservas() {
  return (
    <div>
      <Auth0ProviderSimple>
        <SistemaReservasConAuth />
      </Auth0ProviderSimple>
    </div>
  );
}

export default Reservas;