import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';
import ImgLogin from '../../assets/imagens/login.svg';

// fetch
const login = async (username, password) => {
  try {
    const response = await fetch('http://localhost:8000/api/token/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const { access, refresh } = data;

      
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);

      return true;
    } 
    // controle de erro/feedback
    else {
      const errorData = await response.json();
      console.error('Erro ao fazer login:', errorData);
      return false;
    }
  } catch (error) {
    console.error('Erro de rede ou outro erro:', error);
    return false; 
  }
};

export default function Login() {
  // const pra armazenar user, senha, erro e loading, importa o navigate pra levar pra home depois de logado
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // valiando as credenciais
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const success = await login(username, password);

    //se for igual o que ta armazenado da sucesso e leva pra home se ão exibemensagem de erro
    if (success) {
      navigate('/Home');
    } else {
      setError('Credenciais inválidas. Tente novamente.');
    }

    setLoading(false);
  };

  return (
    <div className="login">
      
      {/* formulário */}
      <form onSubmit={handleLogin}>
        <h1>Login</h1>
        <label htmlFor="username">Usuário</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Insira seu usuário"
        />
        <label htmlFor="password">Senha</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Insira sua senha"
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {/* feedback no botão pra mostrar que o form foi enviado e o sistema ta analizando */}
        <button type="submit" className="buttonLogin" disabled={loading}>
          {loading ? 'Carregando...' : 'Entrar'}
        </button>
      </form>
      <img src={ImgLogin} alt="Imagem de fundo em formato orgânico na cor turquesa" className="imgLogin" />
    </div>
  );
}
