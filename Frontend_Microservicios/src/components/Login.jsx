import React, { useState } from 'react';
import clientService from '../services/client.service';
import { Alert, Box, Button, Stack, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AuthLayout from './common/AuthLayout';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Aquí puedes llamar a tu servicio de inicio de sesión
    clientService
      .loginClient({ email, password })
      .then((response) => {
        // Manejar la respuesta y redirigir al usuario
        console.log('Inicio de sesión exitoso:', response.data);

        localStorage.setItem('userData', JSON.stringify(response.data));

        navigate('/profile'); // Redirigir a la página perfil
      })
      .catch((error) => {
        console.error('Error en inicio de sesión:', error);
        setError('Credenciales incorrectas. Intenta de nuevo.'); // Mostrar error
      });
  };

  const handleNavigate = () => {
    navigate('/'); // Redirigir a la página perfil
  };

  return (
    <AuthLayout
      eyebrow="Acceso clientes"
      title="Iniciar Sesión"
      subtitle="Ingresa con tu correo y contraseña para acceder a tu perfil financiero."
    >
      <Box component="form" onSubmit={handleLogin} noValidate={false}>
        <Stack spacing={2}>
          <TextField
            label="Email"
            variant="outlined"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
          <TextField
            label="Contraseña"
            variant="outlined"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          {error && (
            <Alert severity="error" variant="outlined">
              {error}
            </Alert>
          )}
        </Stack>

        <Stack spacing={1.5} sx={{ mt: 3 }}>
          <Button type="submit" variant="contained" color="primary" fullWidth size="large">
            Iniciar Sesión
          </Button>
          <Button
            onClick={handleNavigate}
            type="submit"
            variant="outlined"
            color="primary"
            fullWidth
            size="large"
          >
            Volver
          </Button>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default Login;
