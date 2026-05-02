const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 8002;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Start the server
app.listen(port, () => {
  console.log(`Frontend server running at http://localhost:${port}`);
});
const PORT = process.env.PORT || 8001;

// Start server with error handling
const server = app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// Handle port-in-use error cleanly
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use.`);
    console.log("👉 Try running on another port:");
    console.log(`   set PORT=8002 && npm run dev`);
  } else {
    console.error("❌ Server error:", err);
  }
});