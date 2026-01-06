import React, { useState } from "react";
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Typography,
  Grid,
  Box,
  Paper,
  Divider,
} from "@mui/material";

const categories = ["Bodysuit", "Crop Top", "Jacket/ Shrug", "Top"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const products = [
  {
    name: "Boutique Wear Cream Shrug",
    category: "Jacket/ Shrug",
    size: "M",
    price: 1299,
    oldPrice: 4000,
    image: "/image/women/boutique wear cream shrug.webp",
  },
  {
    name: "Forever 21 Blue Crop Top",
    category: "Crop Top",
    size: "S",
    price: 699,
    oldPrice: 1400,
    image: "/image/women/forever 21 blue crop top.webp",
  },
  {
    name: "Zapa Red Jacket/ Shrug",
    category: "Jacket/ Shrug",
    size: "L",
    price: 1299,
    oldPrice: 3000,
    image: "/image/women/zapa red jacket shrug.webp",
  },
  {
    name: "Scribbology Blue Top",
    category: "Top",
    size: "M",
    price: 1599,
    oldPrice: 5000,
    image: "/image/women/scribbology blue top.webp",
  },
  {
    name: "Zara Multicolour Top",
    category: "Top",
    size: "S",
    price: 1299,
    oldPrice: 3700,
    image: "/image/women/zara multicolour top.webp",
  },
  {
    name: "Label Ritu Kumar Black Top",
    category: "Top",
    size: "M",
    price: 1499,
    oldPrice: 4000,
    image: "/image/women/label ritu kumar black top.webp",
  },
  {
    name: "Topshop Red Jacket/ Shrug",
    category: "Jacket/ Shrug",
    size: "L",
    price: 2999,
    oldPrice: 12000,
    image: "/image/women/topshop red jacket shrug.jpg",
  },
  {
    name: "A La Mode White Top",
    category: "Top",
    size: "S",
    price: 1199,
    oldPrice: 3000,
    image: "/image/women/a la mode white top.webp",
  },
  {
    name: "H&M Grey Bodysuit",
    category: "Bodysuit",
    size: "XS",
    price: 799,
    oldPrice: 2100,
    image: "/image/women/H&M Grey Bodysuit.webp",
  },
  {
    name: "H&M Silver Crop Top",
    category: "Crop Top",
    size: "S",
    price: 799,
    oldPrice: 1400,
    image: "/image/women/H&M Silver Crop Top.webp",
  },
];

export default function WomenTop() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      !selectedCategory || product.category === selectedCategory;

    const matchSize =
      selectedSizes.length === 0 || selectedSizes.includes(product.size);

    const matchPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchCategory && matchSize && matchPrice;
  });

  const availableSizes = [
    ...new Set(
      products
        .filter((p) => !selectedCategory || p.category === selectedCategory)
        .map((p) => p.size)
    ),
  ];

  const getDiscount = (price, oldPrice) => {
    return Math.round(((oldPrice - price) / oldPrice) * 100) + "%";
  };

  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh", py: 5 }}>
      <Box sx={{ maxWidth: 1400, mx: "auto", display: "flex", gap: 4, px: 2 }}>
        {/* Sidebar */}
        <Paper
          elevation={3}
          sx={{
            width: 270,
            p: 3,
            minHeight: 650,
            position: "sticky",
            top: 20,
            boxShadow: "none",
          }}
        >
          {/* Categories */}
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: 400, letterSpacing: 1, color: "#03322e" }}
          >
            FILTER BY CATEGORIES
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <FormGroup sx={{ rowGap: 0.2 }}>
            {categories.map((cat) => (
              <FormControlLabel
                key={cat}
                control={
                  <Checkbox
                    size="small"
                    sx={{ color: "#03322e", p: 0.7 }}
                    checked={selectedCategory === cat}
                    onChange={() =>
                      setSelectedCategory(selectedCategory === cat ? null : cat)
                    }
                  />
                }
                label={
                  <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                    {cat}
                  </Typography>
                }
              />
            ))}
          </FormGroup>

          <Divider sx={{ my: 2 }} />

          {/* Sizes */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
            SIZE
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1,
            }}
          >
            {sizes
              .filter((s) => !selectedCategory || availableSizes.includes(s))
              .map((size) => (
                <FormControlLabel
                  key={size}
                  control={
                    <Checkbox
                      size="small"
                      sx={{ color: "#03322e", p: 0 }}
                      checked={selectedSizes.includes(size)}
                      onChange={() => {
                        setSelectedSizes((prev) =>
                          prev.includes(size)
                            ? prev.filter((x) => x !== size)
                            : [...prev, size]
                        );
                      }}
                    />
                  }
                  label={size}
                  sx={{
                    m: 0,
                    "& .MuiFormControlLabel-label": {
                      margin: 0,
                    },
                  }}
                />
              ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Price */}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
            PRICE
          </Typography>
          <Slider
            min={0}
            max={5000}
            value={priceRange}
            onChange={(e, newValue) => setPriceRange(newValue)}
            sx={{ width: 200, color: "#03322e" }}
            valueLabelDisplay="auto"
          />
          <Box sx={{ display: "flex", gap: 20, mt: 0.1, alignItems: "center" }}>
            <Typography variant="body2">₹{priceRange[0]}</Typography>
            <Typography variant="body2">₹{priceRange[1]}</Typography>
          </Box>
        </Paper>

        {/* Product Grid */}
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h5"
            align="center"
            gutterBottom
            sx={{
              fontWeight: 700,
              mb: 1.5,
              color: "#03322e",
              letterSpacing: 1,
            }}
          >
            WOMEN'S TOP COLLECTION
          </Typography>

          <Grid container spacing={3} sx={{ justifyContent: "flex-start" }}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, idx) => (
                <Grid item xs={12} sm={6} md={3} key={idx}>
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 220,
                      height: 420,
                      border: "1px solid #e0e0e0",
                      bgcolor: "#fff",
                      borderRadius: 2,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: 4,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "4/3",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          top: 8,
                          left: 8,
                          bgcolor: "#388e3c",
                          color: "#fff",
                          px: 1,
                          py: 0.3,
                          borderRadius: 1,
                          fontSize: 12,
                          fontWeight: "bold",
                        }}
                      >
                        {getDiscount(product.price, product.oldPrice)}
                      </Box>

                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "8px 8px 0 0",
                        }}
                      />
                    </Box>

                    <Box sx={{ p: 1.5, textAlign: "center" }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 600,
                          fontSize: 15,
                          color: "#222",
                          mb: 0.5,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {product.name}
                      </Typography>
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            textDecoration: "line-through",
                            color: "#888",
                            display: "inline",
                          }}
                        >
                          Rs. {product.oldPrice}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "green",
                            ml: 1,
                            fontWeight: 600,
                            display: "inline",
                          }}
                        >
                          Rs. {product.price}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              ))
            ) : (
              <Typography sx={{ mt: 4, ml: 2 }}>No products found.</Typography>
            )}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
