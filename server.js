const express = require("express");
const axios = require("axios");
const NodeCache = require("node-cache");

const app = express();
const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 }); // 5 min cache

const API_URL = "https://www.themealdb.com/api/json/v1/1/";

app.use(express.json());
app.use(express.static("public"));

// Search meals by name
app.get("/search/:name", async (req, res) => {
  const name = req.params.name;
  const cached = cache.get(name);
  if (cached) return res.json(cached);
  try {
    const response = await axios.get(`${API_URL}search.php?s=${name}`);
    cache.set(name, response.data);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "API error" });
  }
});

// Random meal
app.get("/random", async (req, res) => {
  const cached = cache.get("random");
  if (cached) return res.json(cached);
  try {
    const response = await axios.get(`${API_URL}random.php`);
    cache.set("random", response.data);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "API error" });
  }
});

// List categories
app.get("/categories", async (req, res) => {
  const cached = cache.get("categories");
  if (cached) return res.json(cached);
  try {
    const response = await axios.get(`${API_URL}categories.php`);
    cache.set("categories", response.data);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "API error" });
  }
});

// Meals by category
app.get("/category/:name", async (req, res) => {
  const cat = req.params.name;
  const cached = cache.get(cat);
  if (cached) return res.json(cached);
  try {
    const response = await axios.get(`${API_URL}filter.php?c=${cat}`);
    cache.set(cat, response.data);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "API error" });
  }
});

// Meal by ID
app.get("/meal/:id", async (req, res) => {
  const id = req.params.id;
  const cached = cache.get(id);
  if (cached) return res.json(cached);
  try {
    const response = await axios.get(`${API_URL}lookup.php?i=${id}`);
    cache.set(id, response.data);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "API error" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:3000`));
