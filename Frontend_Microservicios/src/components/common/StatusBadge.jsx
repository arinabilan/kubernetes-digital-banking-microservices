import React from 'react';
import { Chip } from '@mui/material';

const stateLabels = {
  1: 'En Revisión Inicial',
  2: 'Pendiente de Documentación',
  3: 'En Evaluación',
  4: 'Pre-Aprobada',
  5: 'En Aprobación Final',
  6: 'Aprobada',
  7: 'Rechazada',
  8: 'Cancelada por el Cliente',
};

const stateTones = {
  1: { bg: '#F1F5F9', color: '#475569' },
  2: { bg: '#FEF3C7', color: '#92400E' },
  3: { bg: '#E0F2FE', color: '#075985' },
  4: { bg: '#DBEAFE', color: '#1D4ED8' },
  5: { bg: '#CCFBF1', color: '#0F766E' },
  6: { bg: '#DCFCE7', color: '#166534' },
  7: { bg: '#FEE2E2', color: '#991B1B' },
  8: { bg: '#F1F5F9', color: '#475569' },
};

export const solicitudeStateLabel = (state) => stateLabels[state] || 'Sin revisar';

const StatusBadge = ({ state, label, size = 'small' }) => {
  const tone = stateTones[state] || { bg: '#F1F5F9', color: '#475569' };

  return (
    <Chip
      size={size}
      label={label || solicitudeStateLabel(state)}
      sx={{
        height: 28,
        fontSize: '0.72rem',
        fontWeight: 700,
        backgroundColor: tone.bg,
        color: tone.color,
        border: 'none',
      }}
    />
  );
};

export default StatusBadge;
