import React from "react";
import {
  Box,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
} from "@mui/material";
import { Facebook, Instagram, LinkedIn, YouTube } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, #022824, #03322e)",
        color: "#fff",
        py: { xs: 6, md: 8 },
        px: { xs: 3, sm: 6, md: 10 },
        mt: 8,
        textAlign: { xs: "center", md: "left" },
      }}
    >
      {/* Top Section */}
      <Grid container spacing={5} justifyContent="center">
        {/* CONTACT INFO */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: "#F4CE14",
              letterSpacing: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            CONTACT INFO
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
              lineHeight: 1.8,
              maxWidth: 260,
              mx: { xs: "auto", md: 0 },
              opacity: 0.9,
            }}
          >
            <strong>Shyam Tank</strong>
            <br />
            Ankur Char Rasta, Near Hotel City Pride,
            <br />
            Sunmill Compound, Lower Parel West,
            <br />
            Gondhinagar - 5050050
          </Typography>

          {/* Social Icons */}
          <Typography
            variant="subtitle2"
            sx={{ mt: 3, fontWeight: 600, color: "#F4CE14" }}
          >
            Follow us
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "flex-start" },
              gap: 1.5,
              mt: 1,
            }}
          >
            {[Facebook, Instagram, LinkedIn, YouTube].map((Icon, i) => (
              <IconButton
                key={i}
                sx={{
                  color: "#fff",
                  bgcolor: "rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  "&:hover": {
                    bgcolor: "#F4CE14",
                    color: "#03322e",
                    transform: "scale(1.1)",
                    transition: "0.3s",
                  },
                }}
              >
                <Icon fontSize="small" />
              </IconButton>
            ))}
          </Box>
        </Grid>

        {/* QUICK LINKS */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: "#F4CE14",
              letterSpacing: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            QUICK LINKS
          </Typography>
          {[
            "About us",
            "Contact",
            "Blogs",
            "Swap With Us",
            "Sell With Us",
            "Testimonials",
            "Press Release",
            "Influencer Coverage",
            "Media Coverage",
          ].map((item, i) => (
            <Typography
              key={i}
              sx={{
                fontSize: 14,
                lineHeight: 2,
                opacity: 0.9,
                "&:hover": { color: "#F4CE14", cursor: "pointer" },
              }}
            >
              {item}
            </Typography>
          ))}
        </Grid>

        {/* HELP & SUPPORT */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: "#F4CE14",
              letterSpacing: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            HELP & SUPPORT
          </Typography>
          <Typography sx={{ fontSize: 14, lineHeight: 2, opacity: 0.9 }}>
            Phone / WA: <strong>+91 99999 99999</strong>
            <br />
            Email:{" "}
            <Link
              href="mailto:admin@shyamtank.com"
              sx={{
                color: "#fff",
                textDecoration: "none",
                "&:hover": { color: "#F4CE14" },
              }}
            >
              admin@shyamtank.com
            </Link>
            <br />
            Privacy Policy
            <br />
            Shipping & Return
            <br />
            Terms & Conditions
            <br />
            FAQs
          </Typography>
        </Grid>

        {/* SHOP BY CATEGORIES */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: "#F4CE14",
              letterSpacing: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            SHOP BY CATEGORIES
          </Typography>
          {["Tops", "Bottoms", "Dresses", "Jackets", "Under 999/-", "Men"].map(
            (item, i) => (
              <Typography
                key={i}
                sx={{
                  fontSize: 14,
                  lineHeight: 2,
                  opacity: 0.9,
                  "&:hover": { color: "#F4CE14", cursor: "pointer" },
                }}
              >
                {item}
              </Typography>
            )
          )}
        </Grid>
      </Grid>

      {/* Divider */}
      <Divider
        sx={{
          borderColor: "rgba(255,255,255,0.2)",
          my: 4,
          width: "80%",
          mx: "auto",
        }}
      />

      {/* Footer Bottom */}
      <Box
        sx={{
          textAlign: "center",
          fontSize: 14,
          color: "rgba(255,255,255,0.8)",
          letterSpacing: 0.5,
        }}
      >
        © {new Date().getFullYear()}{" "}
        <span style={{ color: "#F4CE14", fontWeight: 600 }}>Shyam Tank</span> —
        All Rights Reserved.
      </Box>
    </Box>
  );
};

export default Footer;
