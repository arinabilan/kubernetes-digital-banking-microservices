import React, { useState, useEffect } from 'react';
import documentService from '../services/document.service';
import loanService from '../services/loan.service';
import { Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded';
import InsertDriveFileRoundedIcon from '@mui/icons-material/InsertDriveFileRounded';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const LoanSolicitude = () => {
  const navigate = useNavigate();

  const userData = JSON.parse(localStorage.getItem('userData'));

  //SECTOR PARA OBJETO SOLICITUDE
  const [loanTypes, setLoanTypes] = useState([]);
  const [loanRequirement, setLoanRequirement] = useState([]);
  const [deadline, setDeadline] = useState(0); //plazo solicitado
  const [amount, setAmount] = useState(0); //monto solicitado
  const [date, setDate] = useState('2024-10-24'); //data de solicitud
  const [state, setState] = useState(0); //estado de solicitud 1 - pendiente por defecto
  const [newSolicitude, setNewSolicitude] = useState({}); //en esta variable se guardó nueva solicitud que se acaba de crear para seguir con siguiente paso
  const [selectedType, setSelectedType] = useState('');
  const [loanRequirementSelected, setLoanRequirementSelected] = useState(null);

  const [files, setFiles] = useState({}); // Estado para almacenar los archivos seleccionados

  useEffect(() => {
    loadLoanTypes();
    loadLoanRequirements();
    if (selectedType) {
      const req = loadLoanRequirementsById(selectedType);
      setLoanRequirementSelected(req);
    }
  }, [selectedType]);

  const loadLoanTypes = async () => {
    const response = await loanService.getLoanTypes();
    setLoanTypes(response.data);
  };

  const loadLoanRequirements = async () => {
    const response = await loanService.getLoanRequirements();
    setLoanRequirement(response.data);
  };

  const loadLoanRequirementsById = (id) => {
    return loanRequirement.find((req) => req.typeLoan.id === id);
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleFileChange = (documentId, file) => {
    setFiles((prevFiles) => ({ ...prevFiles, [documentId]: file }));
  };

  const handleDocumentUpload = async (documentId) => {
    const formData = new FormData();
    formData.append('file', files[documentId]);

    try {
      await documentService.uploadDocument(userData.id, documentId, formData);
      alert('Documento subido exitosamente');
    } catch (error) {
      console.error('Error al subir documento:', error);
      alert('Error al subir documento');
    }
  };

  const handleSolicitude = (e) => {
    e.preventDefault();
    // obtener id del tipo de prestamo
    var LoanRequirement = loadLoanRequirementsById(selectedType);
    //debugger
    const savingSolicitude = {
      maxMonths: LoanRequirement.maxMonths,
      interestRate: LoanRequirement.interestRate,
      maxAmount: LoanRequirement.maxAmount,
      deadline,
      amount,
      date,
      state,
      clientId: userData.id,
      loanType: { id: selectedType },
    };

    loanService
      .createSolicitude(savingSolicitude)
      .then((response) => {
        console.log('Solicitud registrada:', response.data);
        setNewSolicitude(response.data);
        localStorage.setItem('solicitudeData', JSON.stringify(response.data));
        handleProfile(); // Pasar al siguiente paso
      })
      .catch((error) => {
        console.error('Error al registrar solicitud:', error);
      });
  };

  return (
    <PageShell>
      <PageHeading
        eyebrow="Nueva solicitud"
        title="Solicitud de Préstamo"
        subtitle="Define el monto y plazo de tu crédito. Luego podrás completar tus datos y documentos."
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 1.15fr) minmax(0, 0.85fr)' },
          gap: { xs: 2.5, xl: 3 },
          alignItems: 'start',
        }}
      >
        <SectionCard
          title="Datos de la solicitud"
          subtitle="Todos los campos son necesarios para continuar"
          icon={<DescriptionRoundedIcon sx={{ fontSize: 21 }} />}
        >
          <Box component="form" onSubmit={handleSolicitude}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 2,
              }}
            >
              <Box sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}>
                <TextField
                  select
                  label="Tipo de Préstamo"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  fullWidth
                >
                  {loanTypes.map((t) => (
                    <MenuItem key={t.id} value={t.id}>
                      {t.type}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>

              <TextField
                label="Monto"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                fullWidth
              />

              <TextField
                label="Plazo en años"
                type="number"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                fullWidth
              />

              <Box sx={{ gridColumn: { xs: 'auto', sm: '1 / -1' } }}>
                <TextField
                  label="Fecha de solicitud"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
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
                Guardar solicitud
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={handleProfile}
                startIcon={<ArrowBackRoundedIcon />}
              >
                Volver al perfil
              </Button>
            </Box>
          </Box>
        </SectionCard>

        <SectionCard
          title="Documentos de la solicitud"
          subtitle="Sube los documentos requeridos para el tipo de préstamo"
          icon={<UploadFileRoundedIcon sx={{ fontSize: 21 }} />}
        >
          {loanRequirementSelected?.documents?.length > 0 ? (
            <Stack spacing={1.5}>
              {loanRequirementSelected.documents.map((d) => (
                <Box
                  key={d.id}
                  sx={{
                    p: 1.75,
                    border: '1px solid #E2E8F0',
                    borderRadius: 2,
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: '9px',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        backgroundColor: '#EFF6FF',
                        color: '#0284C7',
                      }}
                    >
                      <InsertDriveFileRoundedIcon sx={{ fontSize: 18 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 600, color: '#0F2942', fontSize: '0.88rem', overflowWrap: 'anywhere' }}>
                      {d.title}
                    </Typography>
                  </Box>

                  <input
                    className="pb-file-input"
                    type="file"
                    onChange={(e) => handleFileChange(d.id, e.target.files[0])}
                  />

                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<UploadFileRoundedIcon />}
                    onClick={() => handleDocumentUpload(d.id)}
                    sx={{ mt: 1.5 }}
                  >
                    Subir {d.title}
                  </Button>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box
              sx={{
                py: 4,
                px: 2,
                textAlign: 'center',
                border: '1px dashed #CBD5E1',
                borderRadius: 2.5,
                backgroundColor: '#F8FAFC',
              }}
            >
              <UploadFileRoundedIcon sx={{ fontSize: 32, color: '#94A3B8', mb: 1 }} />
              <Typography sx={{ fontWeight: 600, color: '#475569', fontSize: '0.88rem', mb: 0.5 }}>
                Aún no hay documentos para cargar
              </Typography>
              <Typography sx={{ color: '#64748B', fontSize: '0.8rem', lineHeight: 1.55 }}>
                Selecciona un tipo de préstamo para ver los documentos requeridos.
              </Typography>
            </Box>
          )}
        </SectionCard>
      </Box>
    </PageShell>
  );
};

export default LoanSolicitude;
