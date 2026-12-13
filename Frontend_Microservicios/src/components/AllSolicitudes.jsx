import React, { useState, useEffect } from 'react';
import loanService from '../services/loan.service';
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
import { useNavigate } from 'react-router-dom';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import InboxRoundedIcon from '@mui/icons-material/InboxRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';
import StatusBadge, { solicitudeStateLabel } from './common/StatusBadge';

const AllSolicitudes = () => {
  const [allSolicitudes, setAllSolicitudes] = useState([]);
  const [showSolicitudes, setShowSolicitudes] = useState(false);
  const navigate = useNavigate();
  const userExecutive = JSON.parse(localStorage.getItem('userExecutive'));

  useEffect(() => {
    loadSolicitude();
  }, []);

  const getStateFromSolicitude = (solicitud) => solicitudeStateLabel(solicitud.state);

  const loadSolicitude = async () => {
    const response = await loanService.getAllSolicitudes();
    setAllSolicitudes(response.data);
  };

  const handleShowSolicitudes = () => setShowSolicitudes(true);

  const handleEvaluate = (e, solicitudId, state) => {
    e.preventDefault();
    state = state < 1 ? 1 : state;
    loanService
      .modificateSolicitude(solicitudId, userExecutive.id, state)
      .then((response) => {
        console.log('Solicitud modificada:', response.data);
        localStorage.setItem('solicitudCliente', JSON.stringify(response.data));
        navigate('/evaluate');
      })
      .catch((error) => console.error('Error al evaluar solicitud:', error));
  };

  const handleNavigate = () => {
    navigate('/');
  };

  return (
    <PageShell>
      <PageHeading
        eyebrow="Gestión de solicitudes"
        title="Panel Ejecutivo"
        subtitle="Revisa las solicitudes de crédito de los clientes y accede a su evaluación."
        action={
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' } } }}
          >
            <Button
              onClick={handleShowSolicitudes}
              variant="contained"
              color="primary"
              startIcon={<ListAltRoundedIcon />}
            >
              Ver todas las solicitudes
            </Button>
            <Button
              onClick={handleNavigate}
              variant="outlined"
              color="primary"
              startIcon={<ArrowBackRoundedIcon />}
            >
              Volver
            </Button>
          </Stack>
        }
      />

      {showSolicitudes ? (
        <SectionCard
          title="Solicitudes de clientes"
          subtitle={`${allSolicitudes.length} solicitud${allSolicitudes.length === 1 ? '' : 'es'} registrada${allSolicitudes.length === 1 ? '' : 's'}`}
          icon={<GavelRoundedIcon sx={{ fontSize: 21 }} />}
          noPadding
        >
          {allSolicitudes.length > 0 ? (
            <TableContainer>
              <Table sx={{ minWidth: 980 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>N</TableCell>
                    <TableCell>Tipo de Préstamo</TableCell>
                    <TableCell>Monto</TableCell>
                    <TableCell>Tasa de Interés</TableCell>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell align="right">Acción</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {allSolicitudes.map((solicitud, index) => (
                    <TableRow key={solicitud.id}>
                      <TableCell sx={{ color: '#64748B' }}>{index + 1}</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#0F2942' }}>
                        {solicitud.loanType.type}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>
                        {solicitud.amount.toLocaleString()} CLP
                      </TableCell>
                      <TableCell>{(solicitud.interestRate * 100).toFixed(2)}%</TableCell>
                      <TableCell sx={{ color: '#64748B' }}>
                        {new Date(solicitud.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <StatusBadge state={solicitud.state} label={getStateFromSolicitude(solicitud)} />
                      </TableCell>
                      <TableCell align="right">
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          onClick={(e) => handleEvaluate(e, solicitud.id, solicitud.state)}
                        >
                          Evaluar
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Box sx={{ px: 2, py: 6, textAlign: 'center' }}>
              <InboxRoundedIcon sx={{ fontSize: 40, color: '#94A3B8', mb: 1 }} />
              <Typography sx={{ fontWeight: 700, color: '#0F2942', mb: 0.5 }}>
                No hay solicitudes registradas
              </Typography>
              <Typography sx={{ color: '#64748B', fontSize: '0.86rem' }}>
                Las nuevas solicitudes aparecerán en este panel.
              </Typography>
            </Box>
          )}
        </SectionCard>
      ) : (
        <SectionCard
          title="Solicitudes de clientes"
          subtitle="Carga el listado para comenzar la revisión"
          icon={<GavelRoundedIcon sx={{ fontSize: 21 }} />}
        >
          <Box
            sx={{
              py: { xs: 5, sm: 7 },
              px: 2,
              textAlign: 'center',
              border: '1px dashed #CBD5E1',
              borderRadius: 2.5,
              backgroundColor: '#F8FAFC',
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                mx: 'auto',
                mb: 1.5,
                borderRadius: '14px',
                display: 'grid',
                placeItems: 'center',
                backgroundColor: '#EFF6FF',
                color: '#0284C7',
              }}
            >
              <ListAltRoundedIcon sx={{ fontSize: 28 }} />
            </Box>
            <Typography sx={{ fontWeight: 700, color: '#0F2942', mb: 0.5 }}>
              Listado de solicitudes
            </Typography>
            <Typography sx={{ color: '#64748B', fontSize: '0.86rem', maxWidth: 360, mx: 'auto', lineHeight: 1.55 }}>
              Presiona “Ver todas las solicitudes” para cargar el listado y evaluar los casos.
            </Typography>
          </Box>
        </SectionCard>
      )}
    </PageShell>
  );
};

export default AllSolicitudes;
