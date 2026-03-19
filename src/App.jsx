import { useState } from "react";
import { Container, Stack, TextField, Button, Typography } from "@mui/material";

function App() {
  const [city, setCity] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [temp, setTemp] = useState(null);

  // city → coordinates
  const latLonMap = {
    Yangon: { lat: 16.85, lon: 96.15 },
    Tokyo: { lat: 35.69, lon: 139.69 },
    London: { lat: 51.51, lon: -0.13 },
  };

  return (
    <Container maxWidth="xs">
      <Stack spacing={3} mt={10}>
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
          />
          <Button variant="contained">Search</Button>
        </Stack>
      </Stack>
    </Container>
  );
}

export default App;