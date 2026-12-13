import React, { useState, useEffect } from 'react';
import loanService from '../services/loan.service';
import documentService from '../services/document.service';
import clientService from '../services/client.service';
import {
  Box,
  Button,
  Link,
  MenuItem,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PageviewIcon from '@mui/icons-material/Pageview';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';
import StatusBadge from './common/StatusBadge';

// Agregar este componente justo antes de tu componente Evaluate
const DocumentDisplay = ({ documentTitle, clientDocuments, onSwitchChange }) => {
  const findDocumentbyTitle = (documentTitle) => {
    return clientDocuments.find((document) => document.document.title === documentTitle);
  };

  const showOnlyName = (ruta) => {
    return 'Ver ' + ruta.split('_')[1];
  };

  const showState = () => {
    return document.estado ? ' Aprobado' : ' No aprobado';
  };

  const document = findDocumentbyTitle(documentTitle);

  const viewDocument = (fileName) => {
    return documentService.viewDocument(fileName);
  };

  if (!document) {
    return (
      <Typography sx={{ color: '#DC2626', fontSize: '0.78rem', fontWeight: 600 }}>
        Sin documento
      </Typography>
    );
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Tooltip title={showOnlyName(document.rutaDocumento)} arrow placement="top">
        <Link
          href={viewDocument(document.id)}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: 'inline-flex', color: '#0284C7' }}
        >
          <PageviewIcon fontSize="medium" />
        </Link>
      </Tooltip>
      <Tooltip title={showState()} arrow placement="top">
        <Switch
          size="small"
          checked={document.estado}
          onClick={(e) => onSwitchChange(e, document.document.id)}
        />
      </Tooltip>
    </Box>
  );
};

const DetailRow = ({ label, children, attachment }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        md: 'minmax(220px, 1.05fr) minmax(190px, 0.85fr) minmax(130px, auto)',
      },
      gap: { xs: 1, md: 2 },
      alignItems: 'center',
      px: { xs: 2, sm: 2.5 },
      py: 2,
      borderBottom: '1px solid #EDF2F7',
      '&:last-of-type': { borderBottom: 0 },
    }}
  >
    <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155', lineHeight: 1.5 }}>
      {label}
    </Typography>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap', minWidth: 0 }}>
      {children}
    </Box>
    <Box sx={{ justifySelf: { xs: 'start', md: 'end' } }}>{attachment}</Box>
  </Box>
);

const Evaluate = () => {
  const [clientDocuments, setClientDocument] = useState([]);
  //const [clientSavingCapacity, setClientSavingCapacity] = useState({});

  const [clientSavingCapacity, setClientSavingCapacity] = useState({
    balance: 0,
    withdrawals: 0,
    withdrawal: false,
    deposits: 0,
    yearsSavings: 0,
    recentWithdrawals: 0,
  });

  const [clientDates, setClientDates] = useState({
    monthSalary: 0,
    date: 0,
    initialContract: 0,
    dicom: false,
    type: 2,
    mediaSalary: 0,
    monthlyDebt: 0,
  });
  const [client, setClient] = useState({});
  const [solicitudCliente, setSolicitudCliente] = useState({
    id: 0,
    amount: 0,
    interestRate: 0,
    deadline: 0,
    date: new Date(),
    state: 0,
    client: {},
    loanType: { id: 0, type: '' },
  });

  let _solicitudCliente = JSON.parse(localStorage.getItem('solicitudCliente'));
  const navigate = useNavigate();

  useEffect(() => {
    loadEverythingIneed();
  }, []);

  const getStateFromSolicitude = (solicitud) => {
    switch (solicitud.state) {
      case 1:
        return 'En Revisión Inicial';
      case 2:
        return 'Pendiente de Documentación';
      case 3:
        return 'En Evaluación';
      case 4:
        return 'Pre-Aprobada';
      case 5:
        return 'En Aprobación Final';
      case 6:
        return 'Aprobada';
      case 7:
        return 'Rechazada';
      case 8:
        return 'Cancelada por el Cliente';
      default:
        return 'En Revisión Inicial';
    }
  };

  const loadEverythingIneed = async () => {
    try {
      setSolicitudCliente(_solicitudCliente);

      const response = await clientService.getClientDates(_solicitudCliente.clientId);
      setClientDates(response.data); //obtengo datos del cliente

      const responseClient = await clientService.getClient(_solicitudCliente.clientId);
      setClient(responseClient.data); //obtengo cliente

      const responseCapacity = await clientService.getClientCapacity(_solicitudCliente.clientId);
      setClientSavingCapacity(responseCapacity.data); //obtengo capacidad de ahorro del cliente

      const responseDocuments = await documentService.getDocumentsByClientId(_solicitudCliente.clientId);
      setClientDocument(responseDocuments.data); //obtengo documentos del cliente
    } catch (error) {
      console.error('Error al cargar los datos del cliente:', error);
    }
  };

  const saveDocumentState = (e, documentId) => {
    var cd = clientDocuments.find((d) => d.document.id === documentId);
    cd.estado = e.target.checked;
    documentService.putDocument(cd);
    loadEverythingIneed();
  };

  const handleEvaluate = async () => {
    try {
      await clientService.updateDates(clientDates);
      await clientService.updateCapacity(clientSavingCapacity);
      let solicitud = await loanService.evaluateSolicitude(solicitudCliente.id);
      console.log('Evaluación de Solicitud evaluada:', solicitud);
      if (solicitud.data) {
        alert('Solicitud evaluada, queda con estado: ' + getStateFromSolicitude(solicitud.data));
        localStorage.setItem('solicitudCliente', JSON.stringify(solicitud.data));
        //solicitudCliente = JSON.parse(localStorage.getItem('solicitudCliente'));
        setSolicitudCliente(JSON.parse(localStorage.getItem('solicitudCliente')));
      }
    } catch (error) {
      console.error('Error al evaluar solicitud:', error);
    }
  };

  const inputSx = {
    width: { xs: '100%', sm: 180 },
    '& .MuiInputBase-root': { backgroundColor: '#FFFFFF' },
  };

  return (
    <PageShell>
      <PageHeading
        eyebrow="Evaluación crediticia"
        title="Evaluación de Solicitud"
        subtitle="Revisa los antecedentes del cliente, valida sus documentos y ejecuta la evaluación."
        action={
          <StatusBadge
            state={solicitudCliente.state}
            label={getStateFromSolicitude(solicitudCliente)}
            size="medium"
          />
        }
      />

      <Box sx={{ display: 'grid', gap: 2.5 }}>
        <SectionCard
          title="Resumen de la solicitud"
          subtitle="Datos principales del crédito solicitado"
          icon={<DescriptionRoundedIcon sx={{ fontSize: 21 }} />}
          noPadding
        >
          <TableContainer>
            <Table sx={{ minWidth: 900 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Cliente</TableCell>
                  <TableCell>Tipo de Préstamo</TableCell>
                  <TableCell>Monto</TableCell>
                  <TableCell>Tasa de Interés</TableCell>
                  <TableCell>Plazo solicitado</TableCell>
                  <TableCell>Fecha</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow key={solicitudCliente.id}>
                  <TableCell sx={{ fontWeight: 600, color: '#0F2942' }}>
                    {client.name} {client.surname}
                  </TableCell>
                  <TableCell>{solicitudCliente.loanType.type}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>
                    {solicitudCliente.amount.toLocaleString()} CLP
                  </TableCell>
                  <TableCell>{(solicitudCliente.interestRate * 100).toFixed(2)}%</TableCell>
                  <TableCell>{solicitudCliente.deadline / 12} años</TableCell>
                  <TableCell sx={{ color: '#64748B' }}>
                    {new Date(solicitudCliente.date).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </SectionCard>

        <SectionCard
          title="Datos del Cliente"
          subtitle="Antecedentes laborales y financieros declarados"
          icon={<PersonRoundedIcon sx={{ fontSize: 21 }} />}
          noPadding
        >
          <DetailRow
            label="Ingreso Mensual:"
            attachment={
              <DocumentDisplay
                documentTitle="Comprobante de ingresos"
                clientDocuments={clientDocuments}
                onSwitchChange={saveDocumentState}
              />
            }
          >
            <TextField
              type="number"
              value={clientDates.monthSalary}
              required
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, monthSalary: e.target.value })}
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>

          <DetailRow label="Años con banco:">
            <TextField
              type="number"
              value={clientDates.date}
              required
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, date: e.target.value })}
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>Años</Typography>
          </DetailRow>

          <DetailRow label="Años trabajando:">
            <TextField
              type="number"
              value={clientDates.initialContract}
              required
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, initialContract: e.target.value })}
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>Años</Typography>
          </DetailRow>

          <DetailRow
            label="Esta en Dicom:"
            attachment={
              <DocumentDisplay
                documentTitle="Certificado Dicom"
                clientDocuments={clientDocuments}
                onSwitchChange={saveDocumentState}
              />
            }
          >
            <Typography sx={{ fontSize: '0.8rem', color: '#64748B' }}>No</Typography>
            <Switch
              size="small"
              checked={clientDates.dicom}
              onClick={(e) => setClientDates({ ...clientDates, dicom: e.target.checked })}
            />
            <Typography sx={{ fontSize: '0.8rem', color: '#64748B' }}>Si</Typography>
          </DetailRow>

          <DetailRow
            label="Tipo de trabajador:"
            attachment={
              <DocumentDisplay
                documentTitle="Contrato laboral"
                clientDocuments={clientDocuments}
                onSwitchChange={saveDocumentState}
              />
            }
          >
            <TextField
              select
              value={clientDates.type}
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, type: e.target.value })}
              sx={{ ...inputSx, width: { xs: '100%', sm: 200 } }}
            >
              <MenuItem key={1} value={1}>
                Independiente
              </MenuItem>
              <MenuItem key={2} value={2}>
                Con contrato
              </MenuItem>
            </TextField>
          </DetailRow>

          <DetailRow
            label="Promedio de ingresos en ultimos 2 años:"
            attachment={
              <DocumentDisplay
                documentTitle="Comprobante de ingresos de 2 años"
                clientDocuments={clientDocuments}
                onSwitchChange={saveDocumentState}
              />
            }
          >
            <TextField
              type="number"
              value={clientDates.mediaSalary}
              required
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, mediaSalary: e.target.value })}
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>

          <DetailRow label="Deuda mensual:">
            <TextField
              type="number"
              value={clientDates.monthlyDebt}
              required
              size="small"
              onChange={(e) => setClientDates({ ...clientDates, monthlyDebt: e.target.value })}
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>
        </SectionCard>

        <SectionCard
          title="Capacidad de Ahorro"
          subtitle="Comportamiento de la cuenta de ahorro del cliente"
          icon={<SavingsRoundedIcon sx={{ fontSize: 21 }} />}
          noPadding
        >
          <DetailRow
            label="Saldo en cuenta ahorro:"
            attachment={
              <DocumentDisplay
                documentTitle="Certificado de Cuenta Ahorro"
                clientDocuments={clientDocuments}
                onSwitchChange={saveDocumentState}
              />
            }
          >
            <TextField
              type="number"
              value={clientSavingCapacity.balance}
              required
              size="small"
              onChange={(e) =>
                setClientSavingCapacity({ ...clientSavingCapacity, balance: e.target.value })
              }
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>

          <DetailRow label="Suma de retiros en ultimos 12 meses:">
            <TextField
              type="number"
              value={clientSavingCapacity.withdrawals}
              required
              size="small"
              onChange={(e) =>
                setClientSavingCapacity({ ...clientSavingCapacity, withdrawals: e.target.value })
              }
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>

          <DetailRow label="Historial de ahorro consistente:">
            <Typography sx={{ fontSize: '0.8rem', color: '#64748B' }}>No</Typography>
            <Switch
              size="small"
              checked={clientSavingCapacity.withdrawal}
              onClick={(e) =>
                setClientSavingCapacity({
                  ...clientSavingCapacity,
                  withdrawal: e.target.checked,
                })
              }
            />
            <Typography sx={{ fontSize: '0.8rem', color: '#64748B' }}>Si</Typography>
          </DetailRow>

          <DetailRow label="Suma de depositos mensuales de ultimos 12 meses:">
            <TextField
              type="number"
              value={clientSavingCapacity.deposits}
              required
              size="small"
              onChange={(e) =>
                setClientSavingCapacity({ ...clientSavingCapacity, deposits: e.target.value })
              }
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>

          <DetailRow label="Años de antiguidad de la cuenta de ahorro:">
            <TextField
              type="number"
              value={clientSavingCapacity.yearsSavings}
              required
              size="small"
              onChange={(e) =>
                setClientSavingCapacity({ ...clientSavingCapacity, yearsSavings: e.target.value })
              }
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>Años</Typography>
          </DetailRow>

          <DetailRow label="Suma de retiros en ultimos 6 meses:">
            <TextField
              type="number"
              value={clientSavingCapacity.recentWithdrawals}
              required
              size="small"
              onChange={(e) =>
                setClientSavingCapacity({
                  ...clientSavingCapacity,
                  recentWithdrawals: e.target.value,
                })
              }
              sx={inputSx}
            />
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>CLP</Typography>
          </DetailRow>
        </SectionCard>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1.5,
            '& .MuiButton-root': { width: { xs: '100%', sm: 'auto' } },
          }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={handleEvaluate}
            startIcon={<TaskAltRoundedIcon />}
          >
            Evaluar
          </Button>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => navigate('/allsolicitudes')}
            startIcon={<ArrowBackRoundedIcon />}
          >
            Volver
          </Button>
        </Box>
      </Box>
    </PageShell>
  );
};

export default Evaluate;
