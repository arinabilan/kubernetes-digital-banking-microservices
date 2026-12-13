import React, { useState, useEffect } from 'react';
import clientService from '../services/client.service';
import { Box, Button, Checkbox, FormControlLabel, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const LoanSolicitude2 = () => {
  const navigate = useNavigate();

  const userData = JSON.parse(localStorage.getItem('userData'));

  //SECTOR PARA OBJETO CLIENTDATES (DATOS DE CLIENTE)
  const [monthSalary, setMonthSalary] = useState(0); //sueldo mensual del cliente
  const [timeClient, setTimeClient] = useState(0); //cantidad de tiempo (en meses) que lleva siendo cliente del banco, en objeto es atributo date
  const [initialContract, setInitialContract] = useState(0); //cantidad de meses que lleva con el contrato laboral
  const [dicom, setDicom] = useState(false); //booleano para saber si está en dicom o no
  const [typeWorker, setTypeWorker] = useState(2); //tipo de trabajador(1: independiente, 2: no dependiente), por defecto no dependiente, en objeto es atributo type
  const [mediaSalary, setMediaSalary] = useState(0); //promedio de ingresos en ultimos 2 años
  const [monthlyDebt, setMonthlyDebt] = useState(0); //deuda mensual que está pagando cliente

  const [clientDate, setClientDate] = useState({}); //aqui se va a guardar JSON datos del cliente

  useEffect(() => {}, []);

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleClientDates = (e) => {
    e.preventDefault();

    const savingClientDates = {
      monthSalary,
      date: timeClient,
      initialContract,
      dicom,
      type: typeWorker,
      mediaSalary,
      monthlyDebt,
      client: { id: userData.id },
    };

    clientService
      .createDates(savingClientDates)
      .then((response) => {
        console.log('Datos registrados:', response.data);
        setClientDate(response.data);
        localStorage.setItem('clientData', JSON.stringify(response.data));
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
        title="Registro de datos"
        subtitle="Ingresa tus antecedentes laborales y financieros para la evaluación de tu crédito."
      />

      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <SectionCard
          title="Datos del cliente"
          subtitle="Esta información se utiliza para evaluar tu solicitud"
          icon={<PersonRoundedIcon sx={{ fontSize: 21 }} />}
        >
          <Box component="form" onSubmit={handleClientDates}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 2,
              }}
            >
              <TextField
                label="Salario mensual"
                type="number"
                value={monthSalary}
                onChange={(e) => setMonthSalary(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Años con el banco"
                type="number"
                value={timeClient}
                onChange={(e) => setTimeClient(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Años con contrato"
                type="number"
                value={initialContract}
                onChange={(e) => setInitialContract(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Deuda mensual"
                type="number"
                value={monthlyDebt}
                onChange={(e) => setMonthlyDebt(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Tipo de trabajador (1 - Independiente, 2 - No Independiente)"
                type="number"
                value={typeWorker}
                onChange={(e) => setTypeWorker(e.target.value)}
                fullWidth
                required
                sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}
              />

              <TextField
                label="Promedio de ingresos en los últimos 2 años"
                type="number"
                value={mediaSalary}
                onChange={(e) => setMediaSalary(e.target.value)}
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
                      checked={dicom}
                      onChange={(e) => setDicom(e.target.checked)}
                    />
                  }
                  label="¿Está en DICOM?"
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
                Registrar datos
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

export default LoanSolicitude2;
