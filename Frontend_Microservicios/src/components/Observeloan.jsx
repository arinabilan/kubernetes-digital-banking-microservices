import React, { useState, useEffect } from 'react';
import loanService from '../services/loan.service';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const Observeloan = () => {
  const [loan, setLoan] = useState({});
  const navigate = useNavigate();
  const solicitudeId = JSON.parse(localStorage.getItem('solicitudeIdClient'));

  useEffect(() => {
    loadLoan();
  }, []);

  const loadLoan = async () => {
    const response = await loanService.getLoanBySolicitudeId(solicitudeId);
    setLoan(response.data);
  };

  const handleNavigate = () => {
    navigate('/profile');
  };

  const handleNavigate1 = (id) => {
    loanService.changeState(id);
    navigate('/profile');
  };

  const metrics = [
    {
      label: 'Costo Mensual',
      value: loan.monthlyCost,
      icon: <PaymentsRoundedIcon />,
      tone: { bg: '#E0F2FE', color: '#0369A1' },
    },
    {
      label: 'Seguro desgravamento',
      value: loan.insuranceFee,
      icon: <ShieldRoundedIcon />,
      tone: { bg: '#F1F5F9', color: '#475569' },
    },
    {
      label: 'Seguro incendio',
      value: loan.insuranceFire,
      icon: <LocalFireDepartmentRoundedIcon />,
      tone: { bg: '#FEF3C7', color: '#92400E' },
    },
    {
      label: 'Comisiones',
      value: loan.comision,
      icon: <ReceiptLongRoundedIcon />,
      tone: { bg: '#F1F5F9', color: '#475569' },
    },
    {
      label: 'Costo total',
      value: loan.totalCost,
      icon: <AccountBalanceWalletRoundedIcon />,
      tone: { bg: '#DCFCE7', color: '#166534' },
    },
  ];

  return (
    <PageShell>
      <PageHeading
        eyebrow="Detalle de crédito"
        title="Detalles de solicitud"
        subtitle="Revisa los costos asociados al crédito antes de aprobar la solicitud."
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
        title="Resumen del crédito"
        subtitle="Valores informados por el servicio de seguimiento"
        icon={<AccountBalanceWalletRoundedIcon sx={{ fontSize: 21 }} />}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(5, minmax(0, 1fr))',
            },
            gap: 1.5,
          }}
        >
          {metrics.map((metric) => (
            <Box
              key={metric.label}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid #EDF2F7',
                backgroundColor: '#F8FAFC',
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  mb: 1.5,
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                  backgroundColor: metric.tone.bg,
                  color: metric.tone.color,
                  '& svg': { fontSize: 19 },
                }}
              >
                {metric.icon}
              </Box>
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748B', mb: 0.5, lineHeight: 1.4 }}>
                {metric.label}
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: '#0F2942',
                  overflowWrap: 'anywhere',
                }}
              >
                {metric.value} CLP
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            gap: 1.5,
            mt: 2.5,
            pt: 2.5,
            borderTop: '1px solid #EDF2F7',
          }}
        >
          <Typography sx={{ color: '#64748B', fontSize: '0.82rem', lineHeight: 1.55 }}>
            Al aprobar, la solicitud será actualizada en el sistema de seguimiento.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => handleNavigate1(solicitudeId)}
            startIcon={<CheckCircleRoundedIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' }, flexShrink: 0 }}
          >
            Aprobar
          </Button>
        </Box>
      </SectionCard>
    </PageShell>
  );
};

export default Observeloan;
