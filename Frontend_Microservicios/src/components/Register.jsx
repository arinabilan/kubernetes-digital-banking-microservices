import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Stack, TextField } from '@mui/material';

import clientService from '../services/client.service';
import AuthLayout from './common/AuthLayout';

const Register = () => {
  const [rut, setRut] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [birthday, setBirthday] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate(); // Declarar navigate para redirección

  const handleRegister = (e) => {
    e.preventDefault();

    // Aquí puedes llamar a tu servicio de inicio de sesión
    clientService
      .clientRegister({ rut, name, surname, birthday, email, password })
      .then((response) => {
        // Manejar la respuesta y redirigir al usuario
        console.log('Inicio de sesión exitoso:', response);
        navigate('/'); // Redirigir a la página principal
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
      eyebrow="Nueva cuenta"
      title="Registro de Cliente"
      subtitle="Completa tus datos para crear tu cuenta digital en PrestaBanco."
      maxWidth={560}
    >
      <Box component="form" onSubmit={handleRegister} noValidate={false}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 2,
          }}
        >
          <TextField
            label="RUT"
            variant="outlined"
            fullWidth
            value={rut}
            onChange={(e) => setRut(e.target.value)}
            required
          />
          <TextField
            label="Nombre"
            variant="outlined"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Apellido"
            variant="outlined"
            fullWidth
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            required
          />
          <TextField
            label="Fecha de Nacimiento"
            type="date"
            variant="outlined"
            fullWidth
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
          />
          <Box sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}>
            <TextField
              label="Correo Electrónico"
              type="email"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}>
            <TextField
              label="Contraseña"
              type="password"
              variant="outlined"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </Box>
        </Box>

        {error && (
          <Alert severity="error" variant="outlined" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            mt: 3,
            '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' }, flex: { sm: 1 } },
          }}
        >
          <Button type="submit" variant="contained" color="primary" size="large">
            Registrarse
          </Button>
          <Button
            onClick={handleNavigate}
            type="submit"
            variant="outlined"
            color="primary"
            size="large"
          >
            Volver
          </Button>
        </Stack>
      </Box>
    </AuthLayout>
  );
};

export default Register;
