// Header.jsx
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Menu,
  MenuItem,
  Box,
  IconButton,
  Badge,
} from "@mui/material";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircle from "@mui/icons-material/AccountCircle";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  // anchors
  const [womenAnchor, setWomenAnchor] = useState(null);
  const [womenMoreAnchor, setWomenMoreAnchor] = useState(null);
  const [menAnchor, setMenAnchor] = useState(null);
  const [menMoreAnchor, setMenMoreAnchor] = useState(null);
  const [accountAnchor, setAccountAnchor] = useState(null);

  // women
  const openWomen = (e) => setWomenAnchor(e.currentTarget);
  const closeWomen = () => setWomenAnchor(null);

  // women -> more submenu
  const openWomenMore = (e) => setWomenMoreAnchor(e.currentTarget);
  const closeWomenMore = () => setWomenMoreAnchor(null);

  // men
  const openMen = (e) => setMenAnchor(e.currentTarget);
  const closeMen = () => setMenAnchor(null);

  // men -> more
  const openMenMore = (e) => setMenMoreAnchor(e.currentTarget);
  const closeMenMore = () => setMenMoreAnchor(null);

  // account
  const openAccount = (e) => setAccountAnchor(e.currentTarget);
  const closeAccount = () => setAccountAnchor(null);

  return (
    <AppBar
      position="sticky"
      sx={{ backgroundColor: "#03322e", boxShadow: "none" }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 64, sm: 80 },
          px: { xs: 2, sm: 4, md: 6 },
          display: "flex",
          gap: 2,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", mr: 1 }}>
          <Box
            component="img"
            src="/image/lgo.jpg" // <-- make sure this path exists
            alt="Logo"
            sx={{
              width: { xs: 40, sm: 55 },
              height: { xs: 40, sm: 55 },
              objectFit: "contain",
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          />
        </Box>

        {/* Navigation - hidden on small screens (you can add a drawer later) */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            flexGrow: 1,
            justifyContent: "center",
            gap: 1.5,
            alignItems: "center",
          }}
        >
          <Button sx={navBtnSx} onClick={() => navigate("/shop-all")}>
            SHOP ALL
          </Button>

          {/* WOMEN: clicking text goes to collection, caret opens the menu */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Button sx={navBtnSx} onClick={() => navigate("/women-collection")}>
              WOMEN
            </Button>
            <IconButton
              size="small"
              sx={{ color: "#fff", ml: -1 }}
              onClick={openWomen}
              aria-label="open women menu"
            >
              <KeyboardArrowDown sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>

          {/* MEN: same pattern */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Button sx={navBtnSx} onClick={() => navigate("/men-collection")}>
              MEN
            </Button>
            <IconButton
              size="small"
              sx={{ color: "#fff", ml: -2 }}
              onClick={openMen}
              aria-label="open men menu"
            >
              <KeyboardArrowDown sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>

          <Button sx={navBtnSx} onClick={() => navigate("/lounge-wear")}>
            LOUNGE WEAR
          </Button>
          <Button sx={navBtnSx} onClick={() => navigate("/accessories")}>
            ACCESSORIES
          </Button>
          <Button sx={navBtnSx} onClick={() => navigate("/luxury-labels")}>
            LUXURY LABELS
          </Button>
          <Button sx={navBtnSx} onClick={() => navigate("/new-with-tags")}>
            NEW WITH TAGS
          </Button>
        </Box>

        {/* Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton sx={{ color: "#fff" }} aria-label="search">
            <SearchIcon />
          </IconButton>

          <IconButton
            sx={{ color: "#fff" }}
            onClick={openAccount}
            aria-label="account"
          >
            <AccountCircle />
          </IconButton>

          <IconButton
            sx={{ color: "#fff" }}
            aria-label="cart"
            onClick={() => navigate("/cart")}
          >
            <Badge badgeContent={0} color="error">
              <ShoppingBagIcon />
            </Badge>
          </IconButton>
        </Box>

        {/* ---------- MENUS ---------- */}

        {/* WOMEN Menu */}
        <Menu
          anchorEl={womenAnchor}
          open={Boolean(womenAnchor)}
          onClose={closeWomen}
        >
          <MenuItem
            onClick={() => {
              closeWomen();
              navigate("/women-collection/tops");
            }}
          >
            TOPS
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomen();
              navigate("/women-collection/bottoms");
            }}
          >
            BOTTOMS
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomen();
              navigate("/women-collection/dresses");
            }}
          >
            DRESSES
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomen();
              navigate("/women-collection/jacket-shrug");
            }}
          >
            JACKET / SHRUG
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomen();
              navigate("/women-collection/co-ord");
            }}
          >
            CO-ORD
          </MenuItem>
          <MenuItem onClick={openWomenMore}>
            MORE <ArrowRightIcon fontSize="small" sx={{ ml: 1 }} />
          </MenuItem>
        </Menu>

        {/* WOMEN -> MORE submenu */}
        <Menu
          anchorEl={womenMoreAnchor}
          open={Boolean(womenMoreAnchor)}
          onClose={closeWomenMore}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "left" }}
        >
          <MenuItem
            onClick={() => {
              closeWomenMore();
              navigate("/women-collection/jumpsuit");
            }}
          >
            JUMPSUIT
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomenMore();
              navigate("/women-collection/summerwear");
            }}
          >
            SUMMER WEAR
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomenMore();
              navigate("/women-collection/officewear");
            }}
          >
            OFFICE WEAR
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeWomenMore();
              navigate("/women-collection/partywear");
            }}
          >
            PARTY WEAR
          </MenuItem>
        </Menu>

        {/* MEN Menu */}
        <Menu anchorEl={menAnchor} open={Boolean(menAnchor)} onClose={closeMen}>
          <MenuItem
            onClick={() => {
              closeMen();
              navigate("/men-collection/tops");
            }}
          >
            TOPS
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeMen();
              navigate("/men-collection/bottoms");
            }}
          >
            BOTTOMS
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeMen();
              navigate("/men-collection/jacket-shrug");
            }}
          >
            JACKET / SHRUG
          </MenuItem>
          <MenuItem onClick={openMenMore}>
            MORE <ArrowRightIcon fontSize="small" sx={{ ml: 1 }} />
          </MenuItem>
        </Menu>

        {/* MEN -> MORE */}
        <Menu
          anchorEl={menMoreAnchor}
          open={Boolean(menMoreAnchor)}
          onClose={closeMenMore}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "left" }}
        >
          <MenuItem
            onClick={() => {
              closeMenMore();
              navigate("/men-collection/formalwear");
            }}
          >
            FORMAL WEAR
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeMenMore();
              navigate("/men-collection/casualwear");
            }}
          >
            CASUAL WEAR
          </MenuItem>
          <MenuItem
            onClick={() => {
              closeMenMore();
              navigate("/men-collection/partywear");
            }}
          >
            PARTY WEAR
          </MenuItem>
        </Menu>

        {/* ACCOUNT Menu */}
        <Menu
          anchorEl={accountAnchor}
          open={Boolean(accountAnchor)}
          onClose={closeAccount}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: {
              width: 320,
              bgcolor: "#f2f2f2",
              borderRadius: 2,
              p: 3,
              mt: 1.5,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Button
              variant="contained"
              sx={{
                bgcolor: "#03322e",
                color: "#fff",
                width: "100%",
                py: 1.2,
                mb: 2,
              }}
              onClick={() => {
                closeAccount();
                navigate("/account/login");
              }}
            >
              LOGIN
            </Button>
            <Typography sx={{ color: "#000" }}>
              NEW USER?{" "}
              <Typography
                component="span"
                sx={{
                  textDecoration: "underline",
                  cursor: "pointer",
                  color: "#03322e",
                  fontWeight: "bold",
                }}
                onClick={() => {
                  closeAccount();
                  navigate("/account/register");
                }}
              >
                REGISTER NOW
              </Typography>
            </Typography>
          </Box>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

// small reusable style object so the Button sx is not repeated
const navBtnSx = {
  color: "#fff",
  fontWeight: 500,
  letterSpacing: 0.4,
  fontFamily: "Poppins, sans-serif",
  "&:hover": { color: "#d4af37", transform: "scale(1.03)" },
};
