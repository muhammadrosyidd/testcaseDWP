import { Box, Paper, Typography, Button } from '@mui/material';
import type { CartItem } from '../types/types';

interface CartProps {
  cart: CartItem[];
  removeItem: (id: string) => void;
}

export default function Cart({ cart, removeItem }: CartProps) {
  if (cart.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6">Keranjang kosong</Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Pilih paket di beranda atau halaman Paket Data.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {cart.map((item) => (
        <Paper key={item.id} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="body2" color="text.secondary">
                {item.label} • {item.data}
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                Provider: {item.provider} • Masa aktif {item.validity}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="body1" fontWeight="medium">
                Rp {item.price.toLocaleString('id-ID')}
              </Typography>
              <Button variant="outlined" onClick={() => removeItem(item.id)}>
                Hapus
              </Button>
            </Box>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
