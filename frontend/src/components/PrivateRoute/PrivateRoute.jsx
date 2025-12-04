import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('access_token');

  //se não tiver logado com o token manda pra pag de login, protegendo as páginas
  if (!token) {
    return <Navigate to="/Login" replace />;
  }

  return children;
};

export default PrivateRoute;
