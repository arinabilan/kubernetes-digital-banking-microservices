import React, { useState } from 'react';
import executiveService from '../services/executive.service';
import { Alert, Box, Button, Stack, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AuthLayout from './common/AuthLayout';

const Executive = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();

    executiveService
      .loginExecutive({ email, password })
      .then((response) => {
        console.log('Inicio de sesión exitoso:', response.data);

        localStorage.setItem('userExecutive', JSON.stringify(response.data));

        navigate('/allsolicitudes'); // Redirigir a la página de solicitudes
      })
      .catch((error) => {
        console.error('Error en inicio de sesión:', error);
        setError('Credenciales incorrectas. Intenta de nuevo.'); // Mostrar error
      });
  };

  const handleNavigate = () => {
    navigate('/');
  };

  return (
    <AuthLayout
      eyebrow="Acceso ejecutivo"
      title="Iniciar Sesión"
      subtitle="Ingresa al panel de evaluación de solicitudes de crédito."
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

export default Executive;
