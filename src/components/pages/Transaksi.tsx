import { useEffect, useState } from 'react';
import {
  Container, Box, Alert, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Button, Typography, TextField
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { usePhoneValidation } from '../hooks/usePhoneValidation';
import Cart from './Cart';
import PaymentSummary from './MetodePayment';
import Recommendations from './Rekomendasi';
import type { ProviderType, CartItem } from '../types/types';

const ContentWrapper = styled(Box)(() => ({
  maxWidth: '1400px',
  width: '100%',
  margin: '0 auto',
  boxSizing: 'border-box',
}));

const StyledPaper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.palette.background.paper,
  borderRadius: 8,
}));

export default function Transaksi() {
  const navigate = useNavigate();
  const location = useLocation();

  const { cart, total, addItem, removeItem, clearCart } = useCart();
  const {
    phone, handleChange: handlePhoneChange, validate: handleValidate,
    isValid: isPhoneValid, error: phoneError, isValidated
  } = usePhoneValidation();

  const [providers, setProviders] = useState<ProviderType[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{ id: string; message: string } | null>(null);

  const provider = cart.length > 0 ? cart[0].provider : null;
  const recommendations = provider
    ? providers.find((p) => p.name === provider)?.packages || []
    : [];
  const recommendedFiltered = recommendations.filter((r) => !cart.find((c) => c.id === r.id));

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await fetch('/db.json');
        const data = await res.json();
        setProviders(data.providers);
      } catch (err) {
        console.error('Gagal memuat provider:', err);
      }
    };
    fetchProviders();
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const pkgId = q.get('packageId');
    const prov = q.get('provider');

    if (pkgId && prov) {
      const providerObj = providers.find((p) => p.name === prov);
      const pkg = providerObj?.packages?.find((x) => x.id === pkgId);
      if (pkg) {
        const newItem: CartItem = { ...pkg, provider: prov, qty: 1 };
        addItem(newItem);
      }
    }
  }, [location.search, providers]);

  const handlePay = async () => {
    setLoading(true);

    try {
      await new Promise((r) => setTimeout(r, 1200)); 

      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user?.id) {
        alert("Anda belum login.");
        return;
      }

      const newTransaction = {
        id: `TRX-${Date.now()}`,
        userId: user.id,
        phone,
        provider,
        total,
        date: new Date().toISOString(),
        status: 'Sukses',
        items: cart,
      };

      await fetch("http://localhost:5000/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTransaction),
      });

      setSuccessData({
        id: newTransaction.id,
        message: "Pembayaran sukses. Paket akan segera dikirim.",
      });

      clearCart();
    } catch (error) {
      console.error("Gagal menyimpan transaksi:", error);
      alert("Terjadi kesalahan saat menyimpan transaksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        py: 4,
        px: { xs: 1, sm: 2, md: 3 },
        bgcolor: 'white',
        minHeight: '100vh',
        minWidth: '100vw',
        width: '100%',
      }}
    >
      <ContentWrapper>
        {successData && (
          <Alert
            severity="success"
            onClose={() => setSuccessData(null)}
            sx={{ mb: 3 }}
          >
            {successData.message}
          </Alert>
        )}

        <Box display="flex" flexDirection={{ xs: 'column', lg: 'row' }} gap={4}>
         
          <Box sx={{ flex: { xs: '100%', lg: '60%' } }}>
            <StyledPaper>
              <Box mt={2}>
                <Typography variant="body2" fontWeight="medium" mb={1}>
                  Nomor Penerima
                </Typography>

                <Box display="flex" gap={1} alignItems="center">
                  <TextField
                    fullWidth
                    placeholder="08xxxxxxxxxx"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    size="small"
                    error={!isValidated ? !!phoneError : false}
                    helperText={
                      !isValidated
                        ? phoneError || 'Nomor harus diawali 08 dan 9–13 digit.'
                        : ' '
                    }
                    FormHelperTextProps={{
                      sx: { visibility: isValidated ? 'hidden' : 'visible' },
                    }}
                    sx={{ flex: 1 }}
                  />

                  <Button
                    size="small"
                    variant="contained"
                    onClick={handleValidate}
                    sx={{
                      bgcolor: 'primary.main',
                      '&:hover': { bgcolor: 'primary.dark' },
                      height: 40,
                      minWidth: 96,
                      whiteSpace: 'nowrap',
                      mt: '-25px',
                    }}
                  >
                    Validasi
                  </Button>
                </Box>

                {isValidated && isPhoneValid && (
                  <Typography variant="body2" color="success.main" mt={-2} mb={1}>
                    Nomor Aktif
                  </Typography>
                )}

                <Cart cart={cart} removeItem={removeItem} />
              </Box>
            </StyledPaper>

            <PaymentSummary
              cart={cart}
              provider={provider}
              phone={phone}
              paymentMethod={paymentMethod}
              total={total}
              openConfirm={() => setOpenConfirm(true)}
              isPhoneValid={isPhoneValid}
              setPaymentMethod={setPaymentMethod}
            />
          </Box>

          <Box
            sx={{
              flex: { xs: '100%', lg: '40%' },
              mt: { xs: 4, lg: 0 },
              position: { lg: 'sticky' },
              top: 96,
            }}
          >
            <StyledPaper>
              <Typography></Typography>
              <Recommendations
                recommendedFiltered={recommendedFiltered}
                addItem={addItem}
                provider={provider}
              />
            </StyledPaper>
          </Box>
        </Box>

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>
            {successData ? 'Pembayaran Sukses' : 'Konfirmasi Pembayaran'}
          </DialogTitle>

          <DialogContent>
            {!successData ? (
              <DialogContentText sx={{ mb: 2 }}>
                Anda akan membayar Rp {total.toLocaleString('id-ID')} untuk{' '}
                {cart.length} paket ke nomor {phone || '-'} menggunakan{' '}
                {paymentMethod || 'metode pembayaran terpilih'}.
              </DialogContentText>
            ) : (
              <Alert severity="success" sx={{ mt: 2 }}>
                {successData.message} (ID: {successData.id})
              </Alert>
            )}
          </DialogContent>

          <DialogActions>
            {!successData ? (
              <>
                <Button onClick={() => setOpenConfirm(false)}>Batalkan</Button>
                <Button
                  onClick={handlePay}
                  disabled={loading}
                  variant="contained"
                  sx={{
                    bgcolor: 'primary.main',
                    '&:hover': { bgcolor: 'primary.dark' },
                  }}
                >
                  {loading ? 'Memproses...' : 'Konfirmasi & Bayar'}
                </Button>
              </>
            ) : (
              <Button
                variant="contained"
                onClick={() => {
                  setOpenConfirm(false);
                  navigate('/riwayat');
                }}
              >
                Lihat Riwayat
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </ContentWrapper>
    </Container>
  );
}
