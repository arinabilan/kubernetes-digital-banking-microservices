import React from 'react';
import { Box, Typography } from '@mui/material';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';

const Brand = ({ variant = 'dark', subtitle = 'Banca digital' }) => {
  const isLight = variant === 'light';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
      <Box
        aria-hidden="true"
        sx={{
          width: 42,
          height: 42,
          borderRadius: '12px',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
          color: '#FFFFFF',
          background: 'linear-gradient(135deg, #0284C7 0%, #0F2942 72%)',
          boxShadow: '0 10px 22px -12px rgba(2, 132, 199, 0.8)',
        }}
      >
        <AccountBalanceRoundedIcon sx={{ fontSize: 21 }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          component="span"
          sx={{
            display: 'block',
            fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
            fontWeight: 800,
            fontSize: '1.12rem',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: isLight ? '#FFFFFF' : '#0F2942',
          }}
        >
          PrestaBanco
        </Typography>
        {subtitle && (
          <Typography
            component="span"
            sx={{
              display: { xs: 'none', sm: 'block' },
              fontSize: '0.63rem',
              lineHeight: 1.4,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: isLight ? 'rgba(255, 255, 255, 0.62)' : '#64748B',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default Brand;
