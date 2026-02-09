// const express = require("express");
// require("dotenv").config();

// const app = express();
// app.use(express.json());

// const db = require("./db");
// const auth=require("./routes/auth");
// const red=require("./routes/users")

// ✅ correct path
// const studentRoutes = require("./routes/students");

// ✅ mount router
// app.use("/students", studentRoutes);
// app.use("/auth",auth);
// app.use("/users",red);


// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
