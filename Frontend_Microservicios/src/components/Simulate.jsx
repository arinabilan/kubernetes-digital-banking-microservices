import React, { useEffect, useState } from 'react';
import loanService from '../services/loan.service';
import clientService from '../services/client.service';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';
import PercentRoundedIcon from '@mui/icons-material/PercentRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const Simulate = () => {
  const [loanTypes, setLoanTypes] = useState([]);
  const [loanRequirements, setLoanRequirements] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [amount, setAmount] = useState(0); //monto solicitado
  const [years, setYears] = useState(0); //años de prestamo
  const [interest, setInterest] = useState(0); //tasa de interes
  const [interestRate, setInterestRate] = useState(0); //tasa de interes de tipo de prestamo
  const [monthlyPayment, setMonthlyPayment] = useState(null);
  const [maxMonths, setMaxMonths] = useState(0);
  const [maxAmount, setMaxAmount] = useState(0);
  const [document, setDocument] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadLoanTypes();
    loadLoanRequirements();
  }, []);

  const loadLoanTypes = async () => {
    const response = await loanService.getLoanTypes();
    setLoanTypes(response.data);
  };

  const loadLoanRequirements = async () => {
    const response = await loanService.getLoanRequirements();
    setLoanRequirements(response.data);
  };

  const handleNavigate = () => {
    navigate('/profile');
  };

  const calculateMonthlyPayment = async () => {
    try {
      const requirement = loanRequirements.find((req) => req.typeLoan.id === selectedType);
      if (!requirement) {
        alert('Por favor selecciona un tipo de préstamo válido.');
        return;
      }

      //setInterestRate(requirement.interestRate);
      //const response = await clientService.simulateAmount(amount, interest, years);

      const responserate = await loanService.getPercent(requirement.interestRate);
      setInterestRate(responserate.data);
      setMaxMonths(requirement.maxMonths);
      const responsemax = await loanService.getPercent(requirement.maxAmount);
      setMaxAmount(responsemax.data);
      const responseyears = await loanService.getYears(requirement.maxMonths);
      setMaxMonths(responseyears.data);
      setDocument(requirement.documents);

      const response = await clientService.simulateAmount(amount, interest, years);
      setMonthlyPayment(response.data);
    } catch (error) {
      console.error('Error al calcular el pago mensual:', error);
      alert('Ocurrió un error al calcular el pago mensual. Por favor, intenta de nuevo.');
    }
  };

  const metrics = [
    {
      label: 'Tasa de Interés',
      value: `${interestRate}%`,
      icon: <PercentRoundedIcon />,
      tone: { bg: '#E0F2FE', color: '#0369A1' },
    },
    {
      label: 'Cantidad maxima de años',
      value: maxMonths,
      icon: <CalendarMonthRoundedIcon />,
      tone: { bg: '#F1F5F9', color: '#475569' },
    },
    {
      label: 'Monto Máximo',
      value: `${maxAmount}%`,
      icon: <AccountBalanceWalletRoundedIcon />,
      tone: { bg: '#DCFCE7', color: '#166534' },
    },
  ];

  return (
    <PageShell>
      <PageHeading
        eyebrow="Crédito hipotecario"
        title="Simulador de Crédito Hipotecario"
        subtitle="Configura los parámetros de tu crédito y conoce una estimación de tu cuota mensual antes de solicitar."
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 0.95fr) minmax(0, 1.05fr)' },
          gap: { xs: 2.5, lg: 3 },
          alignItems: 'start',
        }}
      >
        <SectionCard
          title="Parámetros de simulación"
          subtitle="Define el tipo de crédito, monto y plazo"
          icon={<TuneRoundedIcon sx={{ fontSize: 21 }} />}
        >
          <Stack spacing={2.25}>
            <TextField
              select
              label="Tipo de Préstamo"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              fullWidth
            >
              {loanTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.type}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Monto"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              fullWidth
            />

            <TextField
              label="Años"
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              fullWidth
            />

            <TextField
              label="Tasa de interes"
              type="number"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              fullWidth
            />
          </Stack>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 1.5,
              mt: 3,
              pt: 2.5,
              borderTop: '1px solid #EDF2F7',
              '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' } },
            }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={calculateMonthlyPayment}
              startIcon={<CalculateRoundedIcon />}
            >
              Calcular
            </Button>
            <Button
              onClick={handleNavigate}
              type="submit"
              variant="outlined"
              color="primary"
              startIcon={<ArrowBackRoundedIcon />}
            >
              Volver al perfil
            </Button>
          </Box>
        </SectionCard>

        <Stack spacing={2.5}>
          <SectionCard
            title="Resultado de la simulación"
            subtitle="Condiciones estimadas según los parámetros ingresados"
            icon={<InsightsRoundedIcon sx={{ fontSize: 21 }} />}
          >
            <Box
              sx={{
                p: { xs: 2.25, sm: 2.75 },
                borderRadius: 2.5,
                color: '#FFFFFF',
                background: 'linear-gradient(135deg, #0F2942 0%, #1E3A5F 62%, #0284C7 100%)',
                mb: 2.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                <PaymentsRoundedIcon sx={{ fontSize: 19, color: '#7DD3FC' }} />
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>
                  Pago Mensual
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  overflowWrap: 'anywhere',
                }}
              >
                {monthlyPayment ? `$${monthlyPayment}` : '—'}
              </Typography>
              <Typography sx={{ mt: 0.75, fontSize: '0.8rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>
                {monthlyPayment
                  ? 'Cuota mensual estimada para tu crédito.'
                  : 'Completa los parámetros y presiona Calcular para obtener tu cuota.'}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              {metrics.map((metric) => (
                <Box
                  key={metric.label}
                  sx={{
                    p: 1.75,
                    borderRadius: 2,
                    border: '1px solid #EDF2F7',
                    backgroundColor: '#F8FAFC',
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      mb: 1.25,
                      borderRadius: '9px',
                      display: 'grid',
                      placeItems: 'center',
                      backgroundColor: metric.tone.bg,
                      color: metric.tone.color,
                      '& svg': { fontSize: 18 },
                    }}
                  >
                    {metric.icon}
                  </Box>
                  <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', lineHeight: 1.4, mb: 0.35 }}>
                    {metric.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      color: '#0F2942',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {metric.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </SectionCard>

          <SectionCard
            title="Documentos requeridos"
            subtitle="Requisitos asociados al tipo de préstamo"
            icon={<DescriptionRoundedIcon sx={{ fontSize: 21 }} />}
            noPadding
          >
            {document.length > 0 ? (
              <TableContainer>
                <Table size="small" sx={{ minWidth: 420 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>N</TableCell>
                      <TableCell>Documentos requeridos</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {document.map((doc, index) => (
                      <TableRow key={doc.id}>
                        <TableCell sx={{ width: 64, color: '#64748B' }}>{index + 1}</TableCell>
                        <TableCell>{doc.title}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Box sx={{ px: 2.5, py: 3.5, textAlign: 'center' }}>
                <Typography sx={{ color: '#64748B', fontSize: '0.86rem' }}>
                  Selecciona un tipo de préstamo y calcula para ver los documentos requeridos.
                </Typography>
              </Box>
            )}
          </SectionCard>
        </Stack>
      </Box>
    </PageShell>
  );
};

export default Simulate;
