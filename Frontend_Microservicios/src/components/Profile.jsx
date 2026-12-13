import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import documentService from '../services/document.service';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Paper,
  Typography,
} from '@mui/material';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded';
import InsertDriveFileRoundedIcon from '@mui/icons-material/InsertDriveFileRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';
import UserBadge from './common/UserBadge';

const navItems = [
  { label: 'Simular Crédito', icon: <CalculateRoundedIcon />, action: 'simulate' },
  { label: 'Solicitud de Crédito', icon: <DescriptionRoundedIcon />, action: 'solicitude' },
  { label: 'Ingresar Datos', icon: <PersonRoundedIcon />, action: 'clientDates' },
  { label: 'Cuenta Ahorro', icon: <SavingsRoundedIcon />, action: 'savingCapacity' },
  { label: 'Subir Documentos', icon: <UploadFileRoundedIcon />, action: 'documents' },
  { label: 'Mis Solicitudes', icon: <ListAltRoundedIcon />, action: 'solicitudes' },
];

const Profile = () => {
  const navigate = useNavigate();
  // Obtener los datos del usuario desde el almacenamiento local
  const userData = JSON.parse(localStorage.getItem('userData'));
  const [documents, setClientDocuments] = useState([]);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    const response = await documentService.getDocumentsByClientId(userData.id);
    console.log('lalala:', response.data);
    setClientDocuments(response.data);
  };

  const handleSimulateLoan = () => {
    // Redirigir a la página de simulación de crédito
    navigate('/simulateloan');
  };

  const handleSolicitude = () => {
    // Redirigir a la página de solicitud
    navigate('/solicitude');
  };

  const handleClienDates = () => {
    navigate('/solicitude2');
  };

  const handleSavingCapacity = () => {
    navigate('/solicitude3');
  };

  const handleDocuments = () => {
    navigate('/documents');
  };

  const handleNavigate = () => {
    navigate('/');
  };

  const handleSolicitudes = () => {
    navigate('/clientsolicitudes');
  };

  const handlers = {
    simulate: handleSimulateLoan,
    solicitude: handleSolicitude,
    clientDates: handleClienDates,
    savingCapacity: handleSavingCapacity,
    documents: handleDocuments,
    solicitudes: handleSolicitudes,
  };

  const renderNav = (mobile = false) => (
    <Box
      sx={
        mobile
          ? {
              display: 'flex',
              gap: 1,
              overflowX: 'auto',
              pb: 0.5,
              '&::-webkit-scrollbar': { height: 4 },
              '&::-webkit-scrollbar-thumb': { backgroundColor: '#CBD5E1', borderRadius: 99 },
            }
          : { display: 'flex', flexDirection: 'column', gap: 0.75 }
      }
    >
      {navItems.map((item) => (
        <Button
          key={item.label}
          variant="text"
          color="primary"
          startIcon={item.icon}
          onClick={handlers[item.action]}
          sx={{
            justifyContent: 'flex-start',
            flexShrink: 0,
            minHeight: 44,
            px: 1.5,
            fontSize: '0.86rem',
            color: '#334155',
            width: mobile ? 'auto' : '100%',
            whiteSpace: 'nowrap',
            border: mobile ? '1px solid #E2E8F0' : 'none',
            backgroundColor: mobile ? '#FFFFFF' : 'transparent',
            '&:hover': {
              backgroundColor: '#EFF6FF',
              color: '#0F2942',
            },
            '& .MuiSvgIcon-root': { color: '#0284C7', fontSize: 20 },
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );

  return (
    <PageShell
      topRight={userData ? <UserBadge name={userData.name} surname={userData.surname} email={userData.email} /> : null}
    >
      <PageHeading
        eyebrow="Mi cuenta"
        title="Perfil de Usuario"
        subtitle={
          userData
            ? `Hola, ${userData.name}. Administra tu información y avanza con tu proceso de crédito.`
            : 'Administra tu información y tu proceso de crédito.'
        }
        action={
          <Button
            variant="outlined"
            color="primary"
            startIcon={<LogoutRoundedIcon />}
            onClick={handleNavigate}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Volver
          </Button>
        }
      />

      {userData ? (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '270px minmax(0, 1fr)' },
            gap: { xs: 2.5, lg: 3 },
            alignItems: 'start',
          }}
        >
          <Box
            component="aside"
            sx={{
              display: { xs: 'none', lg: 'block' },
              position: 'sticky',
              top: 96,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 2,
                border: '1px solid #E2E8F0',
                borderRadius: 3,
                backgroundColor: '#FFFFFF',
              }}
            >
              <Typography
                sx={{
                  px: 1.5,
                  pb: 1.25,
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#94A3B8',
                }}
              >
                Menú
              </Typography>
              {renderNav(false)}
              <Divider sx={{ my: 2 }} />
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  alignItems: 'flex-start',
                  px: 1.5,
                  color: '#64748B',
                }}
              >
                <ShieldRoundedIcon sx={{ fontSize: 18, color: '#16A34A', mt: 0.15 }} />
                <Typography sx={{ fontSize: '0.74rem', lineHeight: 1.5 }}>
                  Tus datos están protegidos y solo se usan para evaluar tu solicitud.
                </Typography>
              </Box>
            </Paper>
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Paper
              elevation={0}
              sx={{
                display: { xs: 'block', lg: 'none' },
                mb: 2.5,
                p: 1,
                border: '1px solid #E2E8F0',
                borderRadius: 2.5,
                backgroundColor: '#FFFFFF',
              }}
            >
              {renderNav(true)}
            </Paper>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
                gap: 2.5,
              }}
            >
              <SectionCard
                title="Resumen del cliente"
                subtitle="Información de tu cuenta PrestaBanco"
                icon={<PersonRoundedIcon sx={{ fontSize: 21 }} />}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                  <Avatar
                    sx={{
                      width: 58,
                      height: 58,
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(135deg, #0F2942 0%, #0284C7 100%)',
                    }}
                  >
                    {`${userData.name?.charAt(0) || ''}${userData.surname?.charAt(0) || ''}` || 'PB'}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                        fontSize: '1.05rem',
                        fontWeight: 800,
                        color: '#0F2942',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {userData.name} {userData.surname}
                    </Typography>
                    <Typography sx={{ color: '#64748B', fontSize: '0.8rem' }}>
                      Cliente PrestaBanco
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'grid', gap: 1.25 }}>
                  <Box
                    sx={{
                      p: 1.75,
                      borderRadius: 2,
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #EDF2F7',
                    }}
                  >
                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94A3B8', mb: 0.35 }}>
                      Nombre
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: '#0F2942', overflowWrap: 'anywhere' }}>
                      {userData.name} {userData.surname}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      p: 1.75,
                      borderRadius: 2,
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #EDF2F7',
                    }}
                  >
                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#94A3B8', mb: 0.35 }}>
                      Correo
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: '#0F2942', overflowWrap: 'anywhere' }}>
                      {userData.email}
                    </Typography>
                  </Box>
                </Box>
              </SectionCard>

              <SectionCard
                title="Documentos subidos"
                subtitle="Archivos asociados a tu carpeta"
                icon={<FolderOpenRoundedIcon sx={{ fontSize: 21 }} />}
              >
                {documents.length > 0 ? (
                  <Box sx={{ display: 'grid', gap: 1.25 }}>
                    {documents.map((doc) => (
                      <Box
                        key={doc.id}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          p: 1.5,
                          border: '1px solid #E2E8F0',
                          borderRadius: 2,
                          backgroundColor: '#FFFFFF',
                        }}
                      >
                        <Box
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '10px',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                            backgroundColor: '#EFF6FF',
                            color: '#0284C7',
                          }}
                        >
                          <InsertDriveFileRoundedIcon sx={{ fontSize: 20 }} />
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography sx={{ fontSize: '0.86rem', fontWeight: 600, color: '#0F2942', overflowWrap: 'anywhere' }}>
                            {doc.document.title}
                          </Typography>
                          <Typography sx={{ fontSize: '0.75rem', color: '#64748B' }}>
                            Cargado el: {new Date(doc.fechaCarga).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      py: { xs: 3.5, sm: 5 },
                      px: 2,
                      textAlign: 'center',
                      border: '1px dashed #CBD5E1',
                      borderRadius: 2.5,
                      backgroundColor: '#F8FAFC',
                    }}
                  >
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        mx: 'auto',
                        mb: 1.5,
                        borderRadius: '14px',
                        display: 'grid',
                        placeItems: 'center',
                        backgroundColor: '#EFF6FF',
                        color: '#0284C7',
                      }}
                    >
                      <UploadFileRoundedIcon sx={{ fontSize: 26 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 700, color: '#0F2942', mb: 0.5 }}>
                      No hay documentos disponibles.
                    </Typography>
                    <Typography sx={{ color: '#64748B', fontSize: '0.84rem', maxWidth: 330, mx: 'auto', lineHeight: 1.55 }}>
                      Cuando subas tus documentos, aparecerán aquí con la fecha de carga.
                    </Typography>
                  </Box>
                )}
              </SectionCard>
            </Box>
          </Box>
        </Box>
      ) : (
        <SectionCard title="Perfil de Usuario" icon={<PersonRoundedIcon sx={{ fontSize: 21 }} />}>
          <Typography variant="body1">No hay datos del usuario disponibles.</Typography>
        </SectionCard>
      )}
    </PageShell>
  );
};

export default Profile;
