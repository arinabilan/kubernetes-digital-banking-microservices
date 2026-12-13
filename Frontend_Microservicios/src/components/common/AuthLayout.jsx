import React from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Brand from './Brand';

const AuthLayout = ({ eyebrow, title, subtitle, children, maxWidth = 480 }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#F8FAFC',
        backgroundImage:
          'radial-gradient(circle at 12% 8%, rgba(2, 132, 199, 0.1), transparent 32%), radial-gradient(circle at 88% 88%, rgba(15, 41, 66, 0.09), transparent 34%)',
      }}
    >
      <Box component="header" sx={{ borderBottom: '1px solid rgba(226, 232, 240, 0.8)' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 2.5 } }}>
          <Brand />
        </Container>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, sm: 3 },
          py: { xs: 3, md: 5 },
        }}
      >
        <Container maxWidth={false} disableGutters sx={{ width: '100%', maxWidth }}>
          <Paper
            component="section"
            elevation={0}
            sx={{
              width: '100%',
              p: { xs: 2.5, sm: 4 },
              border: '1px solid #E2E8F0',
              borderRadius: 3,
              backgroundColor: '#FFFFFF',
              boxShadow: '0 30px 70px -42px rgba(15, 41, 66, 0.45)',
            }}
          >
            {eyebrow && (
              <Typography
                sx={{
                  mb: 1,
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
            <Typography variant="h4" component="h1" sx={{ mb: subtitle ? 1 : 0 }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography sx={{ color: '#64748B', fontSize: '0.93rem', lineHeight: 1.6 }}>
                {subtitle}
              </Typography>
            )}

            <Box sx={{ mt: 3 }}>{children}</Box>
          </Paper>

          <Box
            sx={{
              mt: 2.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0.75,
              color: '#64748B',
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 15 }} />
            <Typography sx={{ fontSize: '0.76rem', fontWeight: 500 }}>
              Conexión segura · PrestaBanco
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default AuthLayout;
