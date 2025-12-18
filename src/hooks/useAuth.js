import { useAuth0 } from '@auth0/auth0-react';
import { useMemo } from 'react';

/**
 * Hook personalizado para manejar autenticación con roles
 */
export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    loginWithRedirect,
    logout: auth0Logout,
    getAccessTokenSilently,
  } = useAuth0();

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'amanoryd@amanoryd.es';

  // Extraer roles del usuario
  const roles = useMemo(() => {
    if (!user) return [];
    
    // Los roles vienen del token en el namespace que definimos en Auth0
    const namespace = 'https://amanoryd.es';
    return user[`${namespace}/roles`] || [];
  }, [user]);

  // Verificar si es admin
  const isAdmin = useMemo(() => {
    if (!isAuthenticated || !user) return false;
    return roles.includes('admin') || user.email === adminEmail;
  }, [isAuthenticated, user, roles, adminEmail]);

  // Verificar si es cliente
  const isCliente = useMemo(() => {
    if (!isAuthenticated || !user) return false;
    return roles.includes('cliente') || !isAdmin;
  }, [isAuthenticated, user, roles, isAdmin]);

  // Login con opciones
  const login = async (options = {}) => {
    await loginWithRedirect({
      appState: { returnTo: window.location.pathname },
      ...options,
    });
  };

  // Logout
  const logout = () => {
    auth0Logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  // Obtener token de acceso
  const getAccessToken = async () => {
    try {
      const token = await getAccessTokenSilently();
      return token;
    } catch (error) {
      console.error('Error obteniendo access token:', error);
      return null;
    }
  };

  // Información del usuario limpia
  const userInfo = useMemo(() => {
    if (!user) return null;

    return {
      id: user.sub,
      email: user.email,
      name: user.name || user.email,
      picture: user.picture,
      roles: roles,
      isAdmin: isAdmin,
      isCliente: isCliente,
    };
  }, [user, roles, isAdmin, isCliente]);

  return {
    // Estados
    user: userInfo,
    isAuthenticated,
    isLoading,
    isAdmin,
    isCliente,
    roles,

    // Métodos
    login,
    logout,
    getAccessToken,
  };
};

export default useAuth;
