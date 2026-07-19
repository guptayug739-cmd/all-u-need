require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use("/api/auth", require("./routes/auth"));
app.use("/api/services", require("./routes/services"));
app.use("/api/service-items", require("./routes/serviceItems"));
app.use("/api/professionals", require("./routes/professionals"));
app.use("/api/bookings", require("./routes/bookings"));

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "All U Need API is running", timestamp: new Date().toISOString() });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => {
  console.log(`All U Need API running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});
