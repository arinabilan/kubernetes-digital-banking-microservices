import React, { useEffect, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import GppGoodRoundedIcon from '@mui/icons-material/GppGoodRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import documentService from '../services/document.service';
import PageShell from './common/PageShell';
import PageHeading from './common/PageHeading';
import SectionCard from './common/SectionCard';

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [fileSalary, setFileSalary] = useState(null);
  const [fileDicom, setFileDicom] = useState(null);
  const [fileCapacity, setFileCapacity] = useState(null);
  const [fileContract, setFileContract] = useState(null);
  const [docSalary, setDocSalary] = useState(null);
  const [docDicom, setDocDicom] = useState(null);
  const [docCapacity, setDocCapacity] = useState(null);
  const [docContract, setDocContract] = useState(null);

  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userData'));

  useEffect(() => {
    loadDocumentTypes();
  }, []);

  const loadDocumentTypes = async () => {
    const response = await documentService.getAllDocuments();
    setDocuments(response.data);

    //Obtener los documentos específicos por su título
    const responseSalary = await documentService.getDocumentByTitle('Comprobante de ingresos de 2 años');
    const responseDicom = await documentService.getDocumentByTitle('Certificado Dicom');
    const responseCapacity = await documentService.getDocumentByTitle('Certificado de Cuenta Ahorro');
    const responseContract = await documentService.getDocumentByTitle('Contrato laboral');

    setDocSalary(responseSalary.data);
    setDocDicom(responseDicom.data);
    setDocCapacity(responseCapacity.data);
    setDocContract(responseContract.data);
  };

  const handleFileChange = (e, setFile) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = (file, docType) => {
    if (!file) {
      alert('Por favor selecciona un archivo.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    documentService
      .uploadDocument(userData.id, docType.id, formData)
      .then(() => {
        alert(`Documento ${docType.title} subido exitosamente`);
      })
      .catch((error) => {
        console.error(`Error al subir el documento ${docType.title}:`, error);
        alert('Posiblemente ya subio ese documento');
      });
  };

  const uploadCards = [
    {
      key: 'salary',
      docType: docSalary,
      file: fileSalary,
      setFile: setFileSalary,
      buttonLabel: 'Subir Comprobante de ingresos',
      icon: <ReceiptLongRoundedIcon />,
    },
    {
      key: 'dicom',
      docType: docDicom,
      file: fileDicom,
      setFile: setFileDicom,
      buttonLabel: 'Subir Certificado Dicom',
      icon: <GppGoodRoundedIcon />,
    },
    {
      key: 'capacity',
      docType: docCapacity,
      file: fileCapacity,
      setFile: setFileCapacity,
      buttonLabel: 'Subir Certificado de Cuenta Ahorro',
      icon: <SavingsRoundedIcon />,
    },
    {
      key: 'contract',
      docType: docContract,
      file: fileContract,
      setFile: setFileContract,
      buttonLabel: 'Subir Contrato laboral',
      icon: <WorkRoundedIcon />,
    },
  ];

  return (
    <PageShell>
      <PageHeading
        eyebrow="Documentación"
        title="Subir Documentos"
        subtitle="Adjunta los documentos de respaldo de tu solicitud. Cada archivo se asocia a tu carpeta de cliente."
        action={
          <Button
            onClick={() => navigate('/profile')}
            variant="outlined"
            color="primary"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Volver al perfil
          </Button>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          gap: 2.5,
        }}
      >
        {uploadCards.map((card) => (
          <SectionCard
            key={card.key}
            title={card.docType?.title || 'Cargando...'}
            subtitle="Formatos de archivo compatibles con el servicio"
            icon={React.cloneElement(card.icon, { sx: { fontSize: 21 } })}
          >
            <Box
              sx={{
                p: { xs: 1.5, sm: 2 },
                border: '1px dashed #CBD5E1',
                borderRadius: 2,
                backgroundColor: '#F8FAFC',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <UploadFileRoundedIcon sx={{ fontSize: 18, color: '#0284C7' }} />
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#475569' }}>
                  {card.file ? card.file.name : 'Selecciona un archivo'}
                </Typography>
              </Box>
              <input
                className="pb-file-input"
                type="file"
                onChange={(e) => handleFileChange(e, card.setFile)}
              />
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => handleUpload(card.file, card.docType)}
              startIcon={<UploadFileRoundedIcon />}
              sx={{ mt: 2 }}
            >
              {card.buttonLabel}
            </Button>
          </SectionCard>
        ))}
      </Box>
    </PageShell>
  );
};

export default Documents;
