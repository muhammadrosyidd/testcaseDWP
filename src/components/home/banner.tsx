import { Link } from "react-router-dom";
import { Button, Box, Typography, Container } from "@mui/material";

export default function Banner() {
  return (
    <Box sx={{ bgcolor: "background.paper", py: 10 }}>
      <Container>
        <Box
          sx={{
            display: "grid",
            gap: 8,
            gridTemplateColumns: { md: "1fr 1fr" },
            alignItems: "center",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                bgcolor: "primary.main",
                px: 2,
                py: 0.5,
                borderRadius: 5,
                fontSize: "0.75rem",
                fontWeight: 500,
                color: "white",
              }}
            >
              Promo Terbaru
            </Box>

            <Typography
              variant="h3"
              sx={{ mt: 2, fontWeight: "bold", color: "info.main" }}
            >
              Beli Paket Data Lebih Cepat, Mudah, dan Terpercaya
            </Typography>

            <Typography sx={{ mt: 2, color: "text.secondary" }}>
              Pilih paket terbaik dari Telkomsel, XL, Indosat, Tri, Smartfren, dan
              lainnya.
            </Typography>

            <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
              <Button component={Link} to="/paket-data" variant="contained" size="large">
                Beli Sekarang
              </Button>
              <Button component={Link} to="/promo" variant="outlined" size="large">
                Lihat Promo
              </Button>
            </Box>
          </Box>

          <Box sx={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <Box
              sx={(theme) => ({
                aspectRatio: "4/3",
                width: "100%",
                maxWidth: 400,
                borderRadius: 4,
                background: `linear-gradient(to bottom right, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                p: 3,
                boxShadow: 5,
              })}
            >
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  height: "100%",
                  borderRadius: 2,
                  bgcolor: (theme) => `rgba(${theme.palette.common.white.replace('#','') ? '255,255,255' : '255,255,255'},0.1)`,
                  color: "white",
                  textAlign: "center",
                }}
              >
                <Typography variant="h2" fontWeight="bold">
                  5G
                </Typography>
                <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                  Kecepatan Maksimal
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
