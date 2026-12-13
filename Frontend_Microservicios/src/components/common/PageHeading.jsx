import React from 'react';
import { Box, Typography } from '@mui/material';

const PageHeading = ({ eyebrow, title, subtitle, action = null }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'flex-start', md: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 2.5, md: 3.5 },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {eyebrow && (
          <Typography
            sx={{
              mb: 0.75,
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#0284C7',
            }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h3" component="h1">
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ mt: 1, color: '#64748B', maxWidth: 680, lineHeight: 1.6 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box sx={{ width: { xs: '100%', md: 'auto' }, flexShrink: 0 }}>{action}</Box>}
    </Box>
  );
};

export default PageHeading;
