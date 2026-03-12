const mongoose = require("mongoose");

mongoose
  .connect(process.env.connectionString)
  .then(() => {
    console.log("succesfully connected to mongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
