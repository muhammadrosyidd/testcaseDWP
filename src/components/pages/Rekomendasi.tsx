import { Box, Paper, Typography, Button } from '@mui/material';
import type { CartItem, Package } from '../types/types';

interface RekomendasiProps {
  recommendedFiltered: Package[];
  addItem: (item: CartItem) => void;
  provider: string | null;
}

export default function Recommendations({ recommendedFiltered, addItem, provider }: RekomendasiProps) {
  if (recommendedFiltered.length === 0) {
    return <Typography variant="body2" color="text.secondary">Tidak ada rekomendasi untuk saat ini.</Typography>;
  }

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <Typography variant="body1" color="primary.main">Rekomendasi Paket Lainnya</Typography>
      {recommendedFiltered.slice(0, 4).map((r) => (
        <Paper key={r.id} sx={{ p: 2, borderRadius: 2 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="body2" color="text.secondary">{r.label}</Typography>
              <Typography variant="body1" fontWeight="medium" color="primary.main">
                {r.data}
              </Typography>
              <Typography variant="body2" color="text.secondary">Masa aktif {r.validity}</Typography>
            </Box>
            <Typography variant="body2" fontWeight="medium">
              Rp {r.price.toLocaleString('id-ID')}
            </Typography>
          </Box>
          <Box mt={2} display="flex" justifyContent="flex-end">
            <Button
              variant="contained"
              onClick={() => addItem({ ...r, provider: provider || '' })}
              sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
            >
              Tambah
            </Button>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
