import { useState } from "react";
import {
  Box,
  Container,
  Stack,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";

function App() {
  const [city, setCity] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // city → coordinates
  const latLonMap = {
    Yangon: { lat: 16.85, lon: 96.15 },
    Tokyo: { lat: 35.69, lon: 139.69 },
    London: { lat: 51.51, lon: -0.13 },
  };

  // fetch weather
  const getWeather = async () => {
    if (!city.trim()) return;

    const normalizedCity =
      city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();

    if (!latLonMap[normalizedCity]) {
      setError("City not supported");
      setTemp(null);
      setSelectedCity("");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const { lat, lon } = latLonMap[normalizedCity];

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const data = await res.json();

      if (!data.current_weather) throw new Error();

      setTemp(data.current_weather.temperature);
      setSelectedCity(normalizedCity);
    } catch {
      setError("Failed to fetch weather");
      setTemp(null);
      setSelectedCity("");
    } finally {
      setLoading(false);
    }
  };

  // temp → color
  const iconColor = temp > 30 ? "#ff7043" : "#42a5f5";

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4f6f8", pt: 10 }}>
      <Container maxWidth="xs">
        <Stack spacing={3}>
          <Typography variant="h5" textAlign="center" fontWeight={600}>
            Weather App
          </Typography>

          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              placeholder="Enter city"
              fullWidth
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && getWeather()}
            />
            <Button variant="contained" onClick={getWeather} disabled={loading}>
              Search
            </Button>
          </Stack>

          {error && (
            <Typography color="error" textAlign="center">
              {error}
            </Typography>
          )}

          <Box
            sx={{
              mt: 2,
              minHeight: 140,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {loading ? (
              <CircularProgress size={28} />
            ) : (
              temp !== null && (
                <Card sx={{ width: "100%", textAlign: "center" }}>
                  <CardContent>
                    <CloudIcon sx={{ fontSize: 50, color: iconColor }} />
                    <Typography mt={1}>{selectedCity}</Typography>
                    <Typography variant="h3">{temp}°</Typography>
                  </CardContent>
                </Card>
              )
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default App;