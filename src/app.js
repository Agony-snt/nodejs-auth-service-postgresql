const express = require('express');
const morgan = require('morgan');
const cors = require("cors")
const path = require('path');
const flash = require('express-flash');
const session = require('express-session');
const cookieParser = require('cookie-parser');

////* Middlewares *////
const { errHandler } = require('./middlewares/errHandler');
const { setHeaders } = require("./middlewares/setHeaders");


////* Routers *////
const authRouter = require("./modules/auth/auth.routes");
const usersRouter = require("./modules/users/users.routes");
const apiDocsRouter = require("./modules/docs/swagger.routes");


////* App Initialization *////
const app = express();


////* Body Parsers *////
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: true, limit: "8mb" }));


////* Cookie Parser *////
app.use(cookieParser());


////* Cors Policies *////
app.use(setHeaders);
app.use(cors());


////* Request Logger *////
app.use(morgan("dev"));


////* Express Flash & Session *//// 
app.use(session({
    secret: "Secret Key",
    resave: false,
    saveUninitialized: false,
}))
app.use(flash());


////* Routes *////
app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/api-docs", apiDocsRouter);


////*404 Handler *////
app.use((req, res, next) => {
    res.status(404).json({
        status: "404 Not Found",
        message: "Route not found"
    });
});


////* Error Handler *////
app.use(errHandler);


module.exports = app;