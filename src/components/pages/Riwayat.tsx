import { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  MenuItem,
  Alert,
  useTheme,
} from "@mui/material";

export default function Riwayat() {
  const theme = useTheme();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchTransactions = async () => {
    if (!user?.id) return;
    try {
      const res = await fetch(`http://localhost:5000/transactions?userId=${user.id}`);
      const data = await res.json();
      setTransactions(data);
      setFiltered(data);
    } catch (error) {
      console.error("Gagal mengambil data transaksi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    let f = transactions;
    if (filterStatus !== "all") f = f.filter((t) => t.status === filterStatus);
    if (query) {
      const q = query.toLowerCase();
      f = f.filter((t) => `${t.id} ${t.provider} ${t.phone}`.toLowerCase().includes(q));
    }
    setFiltered(f);
  }, [filterStatus, query, transactions]);

  const handleClear = async () => {
    if (!window.confirm("Hapus semua riwayat transaksi?")) return;
    for (const t of transactions) {
      await fetch(`http://localhost:5000/transactions/${t.id}`, { method: "DELETE" });
    }
    setTransactions([]);
  };

  // === Jika user belum login ===
  if (!user?.id) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: theme.palette.background.default,
        }}
      >
        <Alert severity="warning" sx={{ width: 400 }}>
          Silakan login untuk melihat riwayat transaksi.
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        minWidth: "100vw",
        maxWidth: "100%",
        bgcolor: theme.palette.background.default,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Container maxWidth="lg" sx={{ py: 6, flex: 1 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h5" fontWeight="bold" color="primary">
              Riwayat Transaksi
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Daftar transaksi pembelian paket data Anda
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="error"
            onClick={handleClear}
            sx={{
              borderColor: theme.palette.error.main,
              color: theme.palette.error.main,
              "&:hover": {
                backgroundColor: theme.palette.error.light,
                borderColor: theme.palette.error.dark,
              },
            }}
          >
            Hapus Semua
          </Button>
        </Box>

        {/* Filter */}
        <Box display="flex" gap={2} mb={3} flexWrap="wrap">
          <TextField
            label="Cari ID, provider, nomor..."
            variant="outlined"
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ flex: 1, minWidth: 240 }}
          />
          <TextField
            label="Status"
            select
            size="small"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            sx={{ width: 180 }}
          >
            <MenuItem value="all">Semua</MenuItem>
            <MenuItem value="Sukses">Sukses</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Gagal">Gagal</MenuItem>
          </TextField>
        </Box>

        {/* Tabel Riwayat */}
        {loading ? (
          <Paper sx={{ p: 4, textAlign: "center", bgcolor: theme.palette.background.paper }}>
            <Typography>Memuat data...</Typography>
          </Paper>
        ) : filtered.length === 0 ? (
          <Paper sx={{ p: 5, textAlign: "center", borderRadius: 3, bgcolor: theme.palette.background.paper }}>
            <Typography fontWeight="bold">Belum ada transaksi</Typography>
            <Typography variant="body2" color="text.secondary">
              Lakukan pembelian untuk melihat riwayat transaksi.
            </Typography>
          </Paper>
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 3,
              bgcolor: theme.palette.background.paper,
              boxShadow: theme.shadows[1],
            }}
          >
            <Table>
              <TableHead sx={{ bgcolor: theme.palette.action.hover }}>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Tanggal</TableCell>
                  <TableCell>Provider</TableCell>
                  <TableCell>Nomor</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id} hover>
                    <TableCell>{t.id}</TableCell>
                    <TableCell>
                      {new Date(t.date).toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell>{t.provider}</TableCell>
                    <TableCell>{t.phone}</TableCell>
                    <TableCell>Rp {t.total.toLocaleString("id-ID")}</TableCell>
                    <TableCell>
                      <Typography
                        color={
                          t.status === "Sukses"
                            ? "success.main"
                            : t.status === "Gagal"
                            ? "error.main"
                            : "warning.main"
                        }
                        fontWeight="medium"
                      >
                        {t.status}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </Box>
  );
}
