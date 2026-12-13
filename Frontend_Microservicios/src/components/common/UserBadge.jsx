import React from 'react';
import { Avatar, Box, Typography } from '@mui/material';

const getInitials = (name = '', surname = '') => {
  const initials = `${name.charAt(0)}${surname.charAt(0)}`.trim();
  return initials || 'PB';
};

const UserBadge = ({ name, surname, email, compact = false }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
      <Avatar
        sx={{
          width: 38,
          height: 38,
          flexShrink: 0,
          fontSize: '0.82rem',
          fontWeight: 800,
          color: '#FFFFFF',
          background: 'linear-gradient(135deg, #0F2942 0%, #0284C7 100%)',
        }}
      >
        {getInitials(name, surname)}
      </Avatar>
      {!compact && (
        <Box sx={{ minWidth: 0, display: { xs: 'none', sm: 'block' } }}>
          <Typography
            sx={{
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#0F2942',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 220,
            }}
          >
            {name} {surname}
          </Typography>
          {email && (
            <Typography
              sx={{
                fontSize: '0.7rem',
                color: '#64748B',
                lineHeight: 1.3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: 220,
              }}
            >
              {email}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default UserBadge;
