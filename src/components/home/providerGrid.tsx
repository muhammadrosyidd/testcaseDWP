import { useNavigate } from "react-router-dom";
import { Box, Typography, ButtonBase, Card, CardContent, Container } from "@mui/material";
import useFetchProviders from "../hooks/useFetchData";
import type { ProviderType } from "../types/types";

function deriveShort(name: string) {
  const match = name.match(/\(([^)]+)\)/);
  if (match && match[1]) return match[1].slice(0, 3);
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + (words[1][0] || "")).toUpperCase();
  return name.slice(0, 3).toUpperCase();
}

export default function ProviderGrid() {
  const navigate = useNavigate();
  const { providers, loading, error } = useFetchProviders();

  const handleClick = (name: string) => {
    navigate(`/paket-data?provider=${encodeURIComponent(name)}`);
  };

  if (loading)
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography>Loading providers...</Typography>
      </Box>
    );

  if (error)
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography color="error">Error loading providers: {error}</Typography>
      </Box>
    );

  return (
    <Box sx={{ width: "100vw", overflowX: "hidden", bgcolor: "background.paper", py: 8 }}>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={4}>
          <Box>
            <Typography variant="h5" fontWeight="bold" color="primary">
              Pilih Provider
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pilih operator favorit Anda
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(6, 1fr)",
            },
          }}
        >
          {providers.map((p: ProviderType) => {
            const short = deriveShort(p.name);
            return (
              <ButtonBase
                key={p.name}
                onClick={() => handleClick(p.name)}
                sx={{
                  width: "100%",
                  textAlign: "center",
                  borderRadius: 2,
                  transition: "all 0.25s ease",
                  display: "block",
                  "&:hover": { transform: "translateY(-4px)" },
                }}
              >
                <Card
                  variant="outlined"
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    boxShadow: 1,
                    transition: "box-shadow 0.2s ease",
                    "&:hover": { boxShadow: 4 },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        mx: "auto",
                        borderRadius: "50%",
                        boxShadow: 2,
                        position: "relative",
                        overflow: "hidden",
                        bgcolor: "transparent",
                      }}
                    >
                      <Box
                        sx={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "text.primary",
                          fontWeight: "bold",
                          fontSize: 14,
                          bgcolor: "transparent",
                        }}
                      >
                        {short}
                      </Box>

                      {p.logo && (
                        <Box
                          component="img"
                          src={p.logo}
                          alt={p.name}
                          loading="lazy"
                          onError={(e: any) => (e.currentTarget.style.display = "none")}
                          sx={{
                            width: "100%",
                            height: "100%",
                            position: "absolute",
                            top: 0,
                            left: 0,
                            objectFit: "cover",
                          }}
                        />
                      )}
                    </Box>
                    <Typography
                      variant="body1"
                      fontWeight="medium"
                      sx={{
                        mt: 2,
                        color: "text.primary",
                        transition: "color 0.3s",
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {p.name}
                    </Typography>
                  </CardContent>
                </Card>
              </ButtonBase>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
