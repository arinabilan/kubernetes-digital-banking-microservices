import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const SectionCard = ({
  title,
  subtitle,
  icon,
  action = null,
  children,
  sx,
  contentSx,
  noPadding = false,
}) => {
  const hasHeader = Boolean(title || action);

  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        border: '1px solid #E2E8F0',
        borderRadius: 3,
        backgroundColor: '#FFFFFF',
        boxShadow: '0 22px 55px -46px rgba(15, 41, 66, 0.5)',
        overflow: 'hidden',
        ...sx,
      }}
    >
      {hasHeader && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            px: { xs: 2, sm: 2.5 },
            py: 2,
            borderBottom: '1px solid #EDF2F7',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
            {icon && (
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                  backgroundColor: '#EFF6FF',
                  color: '#0284C7',
                }}
              >
                {icon}
              </Box>
            )}
            <Box sx={{ minWidth: 0 }}>
              {title && (
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#0F2942',
                    lineHeight: 1.3,
                  }}
                >
                  {title}
                </Typography>
              )}
              {subtitle && (
                <Typography sx={{ color: '#64748B', fontSize: '0.78rem', lineHeight: 1.5 }}>
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Box>
          {action}
        </Box>
      )}

      <Box sx={{ p: noPadding ? 0 : { xs: 2, sm: 2.5 }, ...contentSx }}>{children}</Box>
    </Paper>
  );
};

export default SectionCard;
