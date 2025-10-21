import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import useFetchData from '../hooks/useFetchData';
import type { ProviderType } from '../hooks/useFetchData'; 

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  boxShadow: theme.shadows[3],
  backgroundColor: theme.palette.background.paper,
  width: '100%',
  boxSizing: 'border-box',
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  maxWidth: '1400px',
  width: '100%',
  margin: '0 auto',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
}));

export default function PaketData() {
  const q = new URLSearchParams(useLocation().search);
  const navigate = useNavigate();
  const providerName = q.get('provider') || 'Telkomsel';

  const { providers, loading, error } = useFetchData();

  const packages = useMemo(() => {
    return providers.find((p: ProviderType) => p.name === providerName)?.packages || [];
  }, [providerName, providers]);

  const handleBuyNow = (p: any) => {
    navigate(
      `/transaksi?provider=${encodeURIComponent(providerName)}&packageId=${encodeURIComponent(
        p.id
      )}&append=1`
    );
  };

  if (loading) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography>Loading providers...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        py: 2,
        px: { xs: 1, sm: 2, md: 3 },
        backgroundColor: 'background.default',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        minWidth: '100vw',
        width: '100%',
      }}
    >
      <ContentWrapper>
        <StyledPaper elevation={3}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Box>
              <Typography variant="h6" color="primary.main" fontWeight="bold">
                Paket {providerName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pilih paket yang sesuai kebutuhan Anda
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: { xs: 1, sm: 1.5 },
              justifyContent: 'center',
              width: '100%',
            }}
          >
            {packages.map((p: any) => (
              <Box
                key={p.id}
                sx={{
                  flex: { xs: '100%', sm: 'calc(50% - 8px)', lg: 'calc(33.333% - 8px)' },
                  minWidth: 0,
                  maxWidth: { xs: '100%', sm: '380px', lg: '420px' },
                }}
              >
                <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 1, width: '100%', boxSizing: 'border-box' }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                    <Box sx={{ maxWidth: '70%' }}>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {p.label}
                      </Typography>
                      <Typography variant="h6" color="primary.main" fontWeight="bold" mt={0.5}>
                        {p.data}
                      </Typography>
                    </Box>
                    <Typography variant="body1" fontWeight="medium">
                      Rp {p.price.toLocaleString('id-ID')}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Masa aktif {p.validity}
                  </Typography>
                  <Box mt={2} display="flex" justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      onClick={() => handleBuyNow(p)}
                      sx={(theme) => ({
                        borderColor: theme.palette.primary.main,
                        color: theme.palette.primary.main,
                        '&:hover': { bgcolor: `${theme.palette.primary.main}10` },
                      })}
                    >
                      Beli Sekarang
                    </Button>
                  </Box>
                </Paper>
              </Box>
            ))}
          </Box>
        </StyledPaper>
      </ContentWrapper>
    </Container>
  );
}
