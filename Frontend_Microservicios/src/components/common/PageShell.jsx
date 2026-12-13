import React from 'react';
import { Box, Container } from '@mui/material';
import Brand from './Brand';

const PageShell = ({
  children,
  topRight = null,
  maxWidth = 'lg',
  brandSubtitle = 'Banca digital',
}) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        backgroundColor: '#F8FAFC',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          borderBottom: '1px solid #E2E8F0',
          backgroundColor: 'rgba(248, 250, 252, 0.9)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <Container
          maxWidth={maxWidth}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            py: { xs: 1.5, md: 1.75 },
          }}
        >
          <Brand subtitle={brandSubtitle} />
          {topRight}
        </Container>
      </Box>

      <Container
        maxWidth={maxWidth}
        sx={{
          width: '100%',
          flex: 1,
          py: { xs: 3, md: 4.5 },
        }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default PageShell;
