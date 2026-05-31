// https://stackoverflow.com/questions/7697038/more-than-10-lines-in-a-node-js-stack-error
Error.stackTraceLimit = Infinity;

const bodyParser = require('body-parser')
const cors = require('cors')
const errorhandler = require('errorhandler')
const express = require('express')
const http = require('http')
const methods = require('methods')
const morgan = require('morgan')
const passport = require('passport')
const passport_local = require('passport-local');
const path = require('path')
const session = require('express-session')

const models = require('./models')
const config = require('./config')

function doStart(app) {
  const sequelize = models(__dirname);
  passport.use(
    new passport_local.Strategy(
      {
        usernameField: 'user[email]',
        passwordField: 'user[password]'
      },
      function(email, password, done) {
        sequelize.models.User.findOne({ where: { email: email } })
          .then(function(user) {
            if (!user || !sequelize.models.User.validPassword(user, password)) {
              return done(null, false, { errors: { 'email or password': 'is invalid' } })
            }

            return done(null, user)
          })
          .catch(done)
      }
    )
  )
  app.use(cors())

  // In-memory metrics storage for Extra Credit Observability
  const metrics = {
    totalRequests: 0,
    successRequests: 0,
    errorRequests: 0,
    statusCodes: {},
    endpoints: {},
    latencies: []
  }

  app.use((req, res, next) => {
    console.log("METRICS INTERCEPTED:", req.method, req.originalUrl)
    const start = Date.now()
    res.on('finish', () => {
      const duration = Date.now() - start
      const status = res.statusCode
      
      const originalPath = req.originalUrl.split('?')[0]
      console.log("METRICS FINISHED:", req.method, originalPath, "Status:", status)
      // Track only API calls to focus on backend performance metrics
      if (originalPath.startsWith('/api') && originalPath !== '/api/metrics') {
        const route = `${req.method} ${originalPath}`
        metrics.totalRequests++
        if (status >= 400) {
          metrics.errorRequests++
        } else {
          metrics.successRequests++
        }
        metrics.statusCodes[status] = (metrics.statusCodes[status] || 0) + 1
        metrics.endpoints[route] = (metrics.endpoints[route] || 0) + 1
        metrics.latencies.push(duration)
        if (metrics.latencies.length > 200) {
          metrics.latencies.shift() // keep last 200 requests
        }
      }
    })
    next()
  })

  app.get('/api/metrics', (req, res) => {
    const avgLatency = metrics.latencies.length > 0 
      ? Math.round(metrics.latencies.reduce((a, b) => a + b, 0) / metrics.latencies.length) 
      : 0
    
    // Sort endpoints by call frequency
    const topEndpoints = Object.entries(metrics.endpoints)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .reduce((obj, [key, val]) => {
        obj[key] = val
        return obj
      }, {})

    res.json({
      totalRequests: metrics.totalRequests,
      successRequests: metrics.successRequests,
      errorRequests: metrics.errorRequests,
      statusCodes: metrics.statusCodes,
      topEndpoints,
      avgLatency,
      latencies: metrics.latencies
    })
  })

  // Normal express config defaults
  if (config.verbose) {
    app.use(morgan('combined'))
  }
  app.use(bodyParser.urlencoded({ extended: false }))
  app.use(bodyParser.json())
  app.use(require('method-override')())
  const buildDir = path.join(__dirname, '..', 'frontend', 'dist');
  app.use(express.static(buildDir));
  app.get(new RegExp('^(?!' + config.apiPath + '(/|$))'), function (req, res) {
    res.sendFile(path.join(buildDir, 'index.html'));
  });
  app.use(session({ secret: 'conduit', cookie: { maxAge: 60000 }, resave: false, saveUninitialized: false }))
  app.use(require('./routes'))

  // 404 handler.
  app.use(function (req, res, next) {
    res.status(404).send('error: 404 Not Found ' + req.path)
  })

  // Error handlers
  if (config.isProduction) {
    app.use(function(err, req, res, next) {
      console.error(err.stack)
      res.status(500).send('error: 500 Internal Server Error')
    });
  } else {
    app.use(errorhandler())
  }

  if (!module.parent) {
    (async () => {
      try {
        await sequelize.authenticate();
        await sequelize.sync();
        app.set('sequelize', sequelize)
        start();
      } catch (e) {
        console.error(e);
        process.exit(1)
      }
    })()
  }
}

function start(cb) {
  const server = app.listen(config.port, function() {
    console.log('Backend listening on: http://localhost:' + config.port)
    cb && cb(server)
  })
}

const app = express()
doStart(app)

module.exports = { app, start }
