import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import homeService from '../services/home.service';
import clientService from '../services/client.service';
import {
  Box,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const Home = () => {
  const [clients, setClients] = useState([]);

  const navigate = useNavigate;

  const init = () => {
    clientService
      .getAll()
      .then((response) => {
        console.log('Mostrando listado de todos los clientes', response), setClients(response.data);
      })
      .catch((error) => {
        console.log('error', error);
      });
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <PageShell>
      <PageHeading
        eyebrow="Administración"
        title="Directorio de clientes"
        subtitle="Listado de clientes registrados en el servicio de registro."
        action={
          <Link style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="primary" startIcon={<AddRoundedIcon />}>
              Añadir
            </Button>
          </Link>
        }
      />

      <SectionCard
        title="Clientes registrados"
        subtitle={`${clients.length} cliente${clients.length === 1 ? '' : 's'} en el listado`}
        icon={<PeopleAltRoundedIcon sx={{ fontSize: 21 }} />}
        noPadding
      >
        {clients.length > 0 ? (
          <TableContainer>
            <Table sx={{ minWidth: 850 }} size="small" aria-label="Listado de clientes">
              <TableHead>
                <TableRow>
                  <TableCell align="left">Rut</TableCell>
                  <TableCell align="left">Nombre</TableCell>
                  <TableCell align="right">Apellido</TableCell>
                  <TableCell align="right">Nacimiento</TableCell>
                  <TableCell align="right">Email</TableCell>
                  <TableCell align="left">Operaciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell align="left" sx={{ fontWeight: 600, color: '#0F2942' }}>
                      {client.rut}
                    </TableCell>
                    <TableCell align="left">{client.name}</TableCell>
                    <TableCell align="right">{client.surname}</TableCell>
                    <TableCell align="right" sx={{ color: '#64748B' }}>
                      {client.birthday}
                    </TableCell>
                    <TableCell align="right" sx={{ color: '#64748B' }}>
                      {client.email}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button
                          variant="contained"
                          color="info"
                          size="small"
                          onClick={() => handleEdit(client.id)}
                        >
                          Editar
                        </Button>
                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          onClick={() => handleDelete(client.id)}
                        >
                          Eliminar
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ px: 2, py: 6, textAlign: 'center' }}>
            <PeopleAltRoundedIcon sx={{ fontSize: 40, color: '#94A3B8', mb: 1 }} />
            <Typography sx={{ fontWeight: 700, color: '#0F2942', mb: 0.5 }}>
              No hay clientes registrados
            </Typography>
            <Typography sx={{ color: '#64748B', fontSize: '0.86rem' }}>
              Los clientes aparecerán aquí cuando se registren.
            </Typography>
          </Box>
        )}
      </SectionCard>
    </PageShell>
  );
};

export default Home;
