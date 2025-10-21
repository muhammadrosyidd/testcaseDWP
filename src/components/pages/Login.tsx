import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from "@mui/material";

export default function AuthPage() {
  const [tabValue, setTabValue] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/users";
  const navigate = useNavigate();
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}?email=${email}`);
      const users = await res.json();

      if (users.length > 0 && users[0].password === password) {
        localStorage.setItem("user", JSON.stringify(users[0]));

        alert(`Login berhasil! Selamat datang, ${users[0].name}`);
        navigate("/index");
      } else {
        alert("Email atau password salah");
      }
    } catch {
      alert("Gagal terhubung ke server mock");
    } finally {
      setLoading(false);
    }
  };

  
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Password tidak cocok!");
      return;
    }

    setLoading(true);
    try {
      const checkRes = await fetch(`${API_URL}?email=${email}`);
      const existing = await checkRes.json();

      if (existing.length > 0) {
        alert("Email sudah terdaftar!");
        setLoading(false);
        return;
      }

      const newUser = { name, email, phone, password };
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (res.ok) {
        alert("Registrasi berhasil! Silakan login.");
        setEmail("");
        setPassword("");
        setName("");
        setPhone("");
        setConfirmPassword("");
        setTabValue("login");
      }
    } catch {
      alert("Gagal registrasi ke server mock");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minWidth="100vw"
      minHeight="100vh"
      bgcolor="background.default"
    >
      <Paper
        elevation={4}
        sx={{
          width: 400,
          p: 4,
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="primary" mb={1}>
          DataXpress
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Kelola pembelian paket data Anda
        </Typography>

        
        <Tabs
          value={tabValue}
          onChange={(_, v) => setTabValue(v)}
          centered
          sx={{ mb: 3 }}
        >
          <Tab label="Login" value="login" />
          <Tab label="Daftar" value="register" />
        </Tabs>

        
        {tabValue === "login" && (
          <Box component="form" onSubmit={handleLogin} sx={{ mt: 2 }}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                mt: 1,
              }}
            >
              <Button size="small">Lupa Password?</Button>
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? "Memproses..." : "Login"}
            </Button>
          </Box>
        )}

        
        {tabValue === "register" && (
          <Box component="form" onSubmit={handleRegister} sx={{ mt: 2 }}>
            <TextField
              label="Nama Lengkap"
              fullWidth
              required
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              required
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Nomor HP"
              type="tel"
              fullWidth
              required
              margin="normal"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              label="Konfirmasi Password"
              type="password"
              fullWidth
              required
              margin="normal"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? "Mendaftar..." : "Daftar Sekarang"}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
