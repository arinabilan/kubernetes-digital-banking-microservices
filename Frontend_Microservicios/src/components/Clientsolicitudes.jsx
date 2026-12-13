import React, { useState, useEffect } from 'react';
import loanService from '../services/loan.service';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import InboxRoundedIcon from '@mui/icons-material/InboxRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';
import StatusBadge, { solicitudeStateLabel } from './common/StatusBadge';
import UserBadge from './common/UserBadge';

const Clientsolicitudes = () => {
  const [allSolicitudes, setAllSolicitudes] = useState([]);
  const navigate = useNavigate();
  const userClient = JSON.parse(localStorage.getItem('userData'));

  useEffect(() => {
    loadSolicitude();
  }, []);

  const getStateFromSolicitude = (solicitud) => solicitudeStateLabel(solicitud.state);

  const loadSolicitude = async () => {
    const response = await loanService.getAllSolicitudeByClientIdFromTracking(userClient.id);
    setAllSolicitudes(response.data);
  };

  const handleNavigate = () => {
    navigate('/profile');
  };

  const handleNavigate1 = (id) => {
    localStorage.setItem('solicitudeIdClient', id);
    navigate('/loanobserve');
  };

  return (
    <PageShell
      topRight={
        userClient ? (
          <UserBadge name={userClient.name} surname={userClient.surname} email={userClient.email} />
        ) : null
      }
    >
      <PageHeading
        eyebrow="Mi historial"
        title="Mis Solicitudes"
        subtitle="Consulta el estado de tus solicitudes y revisa los detalles cuando estén disponibles."
        action={
          <Button
            onClick={handleNavigate}
            variant="outlined"
            color="primary"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Volver al perfil
          </Button>
        }
      />

      <SectionCard
        title="Historial de solicitudes"
        subtitle={`${allSolicitudes.length} solicitud${allSolicitudes.length === 1 ? '' : 'es'} en tu historial`}
        icon={<AssignmentRoundedIcon sx={{ fontSize: 21 }} />}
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
                      {solicitud.state === 4 && ( // Mostrar botón solo si estado es 4
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          onClick={() => handleNavigate1(solicitud.id)}
                        >
                          Revisar detalles
                        </Button>
                      )}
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
              Aún no tienes solicitudes
            </Typography>
            <Typography sx={{ color: '#64748B', fontSize: '0.86rem' }}>
              Cuando registres una solicitud, podrás seguir su estado desde aquí.
            </Typography>
          </Box>
        )}
      </SectionCard>
    </PageShell>
  );
};

export default Clientsolicitudes;
