const reactRefresh = require('@vitejs/plugin-react-refresh')

module.exports = {
  plugins: [reactRefresh()],
  server: {
    port: 5173
  }
}
