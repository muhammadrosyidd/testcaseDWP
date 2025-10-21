import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { CartItem } from '../types/types';

interface PaymentSummaryProps {
  cart: CartItem[];
  provider: string | null;
  phone: string;
  paymentMethod: string | null;
  total: number;
  openConfirm: () => void;
  isPhoneValid: boolean;
  setPaymentMethod: (method: string) => void;
}

export default function PaymentSummary({
  cart, provider, phone, paymentMethod, total, openConfirm, isPhoneValid, setPaymentMethod
}: PaymentSummaryProps) {
  const navigate = useNavigate();
  const methods = ['E-Wallet (OVO/GoPay)', 'Dana', 'Bank Transfer', 'Kartu Kredit'];

  if (cart.length === 0) return null;

  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ p: 3, borderRadius: 2, backgroundColor: 'background.paper' }}>
        <Typography variant="body1" fontWeight="medium" color="primary.main">
          Ringkasan
        </Typography>

        <Box mt={2} display="flex" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">Provider</Typography>
          <Typography variant="body2" fontWeight="medium">{provider}</Typography>
        </Box>

        <Box mt={1} display="flex" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">Nomor</Typography>
          <Typography variant="body2" fontWeight="medium">{phone || '-'}</Typography>
        </Box>

        <Box mt={2}>
          <Typography variant="body2" fontWeight="medium" color="primary.main" mb={1}>
            Metode Pembayaran
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
            {methods.map((method) => (
              <Button
                key={method}
                fullWidth
                sx={{ flex: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(25% - 6px)' } }}
                variant={paymentMethod === method ? 'contained' : 'outlined'}
                onClick={() => setPaymentMethod(method)}
              >
                {method}
              </Button>
            ))}
          </Box>
        </Box>

        <Box mt={2} pt={2} borderTop={1} borderColor="divider">
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">Total</Typography>
            <Typography variant="h6" fontWeight="bold" color="primary.main">
              Rp {total.toLocaleString('id-ID')}
            </Typography>
          </Box>
          <Box mt={2} display="flex" gap={1}>
            <Button
              variant="contained"
              disabled={!isPhoneValid || !paymentMethod}
              onClick={openConfirm}
              sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
            >
              Bayar Sekarang
            </Button>
      <Button onClick={() => navigate('/paket-data')} variant="outlined">Batalkan</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
