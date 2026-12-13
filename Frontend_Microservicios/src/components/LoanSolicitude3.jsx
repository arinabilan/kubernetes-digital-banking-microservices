import React, { useState, useEffect } from 'react';
import clientService from '../services/client.service';
import { Box, Button, Checkbox, FormControlLabel, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const LoanSolicitude3 = () => {
  const navigate = useNavigate();

  const userData = JSON.parse(localStorage.getItem('userData'));

  //SECTOR PARA OBJETO SAVINGCAPACITY (CAPACIDAD DE AHORRO)
  const [balance, setBalance] = useState(0); //saldo enn cuenta ahorro que sera para R71:saldo minimo requerido
  const [withdrawals, setWithdrawals] = useState(0); //suma de retiros en ultimos 12 meses R72:Historial de ahorro consistente
  const [withdrawal, setWithdrawal] = useState(false); //historial de ahorro consistente: ¿Tiene Usted ahorro consistente en ultimos 12 meses? - (True o False)
  const [deposits, setDeposits] = useState(0); //suma de depositos mensuales de ultimos 12 meses R73:Depositos periodicos
  const [yearsSavings, setYearsSavings] = useState(0); //años de antiguidad de la cuenta de ahorro R74:Relacion saldo/Años antiguidad
  const [recentWithdrawals, setRecentWithdrawals] = useState(0); //suma de retiros en ultimos 6 meses R75:Retiros recientes

  const [savingCapacity, setSavingCapacity] = useState({}); //aqui se va a guardar JSON capacidad de ahorro del cliente

  useEffect(() => {}, []);

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleSavingCapacity = (e) => {
    e.preventDefault();

    const savingSaveCapacity = {
      balance,
      withdrawals,
      withdrawal,
      deposits,
      yearsSavings,
      recentWithdrawals,
      client: { id: userData.id },
    };

    clientService
      .savingCapacity(savingSaveCapacity)
      .then((response) => {
        console.log('Cuenta ahorro registrada:', response.data);
        setSavingCapacity(response.data);
        localStorage.setItem('savingCapacity', JSON.stringify(response.data));
        alert('Listo!');
        navigate('/profile');
      })
      .catch((error) => {
        console.error('Error al registrar datos:', error);
      });
  };

  return (
    <PageShell>
      <PageHeading
        eyebrow="Información financiera"
        title="Registro cuenta ahorro"
        subtitle="Completa los antecedentes de tu cuenta de ahorro para respaldar tu capacidad financiera."
      />

      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <SectionCard
          title="Capacidad de ahorro"
          subtitle="Datos de tu cuenta y comportamiento de ahorro"
          icon={<SavingsRoundedIcon sx={{ fontSize: 21 }} />}
        >
          <Box component="form" onSubmit={handleSavingCapacity}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 2,
              }}
            >
              <TextField
                label="Saldo en cuenta ahorro"
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Suma de retiros"
                type="number"
                value={withdrawals}
                onChange={(e) => setWithdrawals(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Suma depositos mensuales de ultimos 12 meses"
                type="number"
                value={deposits}
                onChange={(e) => setDeposits(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Años con cuenta de ahorro"
                type="number"
                value={yearsSavings}
                onChange={(e) => setYearsSavings(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Suma de retiro en ultimos 6 meses"
                type="number"
                value={recentWithdrawals}
                onChange={(e) => setRecentWithdrawals(e.target.value)}
                fullWidth
                required
                sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}
              />

              <Box
                sx={{
                  gridColumn: { xs: 'auto', sm: '1 / -1' },
                  p: 1.5,
                  borderRadius: 2,
                  border: '1px solid #E2E8F0',
                  backgroundColor: '#F8FAFC',
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={withdrawal}
                      onChange={(e) => setWithdrawal(e.target.checked)}
                    />
                  }
                  label="¿Tiene Usted ahorro consistente?"
                  sx={{ m: 0, '& .MuiFormControlLabel-label': { fontSize: '0.9rem', color: '#334155' } }}
                />
              </Box>
            </Box>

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
                type="submit"
                variant="contained"
                color="primary"
                startIcon={<SaveRoundedIcon />}
              >
                Registrar cuenta ahorro
              </Button>
              <Button
                onClick={handleProfile}
                variant="outlined"
                color="primary"
                startIcon={<ArrowBackRoundedIcon />}
              >
                Regresar al perfil
              </Button>
            </Box>
          </Box>
        </SectionCard>
      </Box>
    </PageShell>
  );
};

export default LoanSolicitude3;
