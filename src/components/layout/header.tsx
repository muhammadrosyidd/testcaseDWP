import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Box,
  Typography,
  Container,
  useScrollTrigger,
  Slide,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";

const navItems = [
  { to: "/index", label: "Home" },
  { to: "/paket-data", label: "Paket Data" },
    { to: "/riwayat", label: "Riwayat" },
];

interface Props {
  children: React.ReactElement;
}

function HideOnScroll(props: Props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Yakin ingin logout?");
    if (confirmLogout) {
      localStorage.removeItem("user");
      sessionStorage.clear();
      alert("Berhasil logout!");
      navigate("/"); 
    }
  };

  return (
    <HideOnScroll>
      <AppBar
        position="sticky"
        sx={(theme) => ({
          alignContent: "center",
          bgcolor: theme.palette.background.paper,
          background: `linear-gradient(to right, ${theme.palette.background.paper}, ${theme.palette.background.default})`,
          backdropFilter: "blur(20px)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          borderBottom: `1px solid ${theme.palette.divider}`,
        })}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
            {/* Logo */}
            <Box
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                variant="h5"
                component="span"
                sx={{
                  fontWeight: "bold",
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                DataXpress
              </Typography>
            </Box>

            {/* Navigation */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 4 }}>
              {navItems.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Button
                    key={item.to}
                    component={Link}
                    to={item.to}
                    sx={{
                      color: isActive ? "primary.main" : "text.secondary",
                      fontWeight: isActive ? "bold" : "normal",
                      position: "relative",
                      "&:hover": {
                        color: "primary.main",
                        backgroundColor: "transparent",
                      },
                      "&::after": isActive
                        ? {
                            content: '""',
                            position: "absolute",
                            bottom: -8,
                            left: 0,
                            right: 0,
                            height: 2,
                            backgroundColor: "primary.main",
                            borderRadius: 1,
                          }
                        : {},
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Account & Logout */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton
                component={Link}
                to="/index"
                color="primary"
                size="medium"
                sx={{ border: 1, borderColor: "primary.main" }}
              >
                <AccountCircleIcon />
              </IconButton>

              <IconButton
                color="error"
                size="medium"
                onClick={handleLogout}
                sx={{
                  border: 1,
                  borderColor: "error.main",
                  "&:hover": {
                    bgcolor: "error.light",
                    color: "white",
                  },
                }}
              >
                <LogoutIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </HideOnScroll>
  );
}
