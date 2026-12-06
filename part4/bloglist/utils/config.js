require('dotenv').config()

// Fix my local DNS problems
if (process.env.USE_CUSTOM_DNS === 'true') {
  const dns = require('node:dns')
  // dns.setServers(['193.210.18.18'])
  dns.setServers(['1.1.1.1'])
}

const PORT = process.env.PORT
const MONGODB_URI = process.env.NODE_ENV === 'test'
  ? process.env.TEST_MONGODB_URI
  : process.env.MONGODB_URI

module.exports = {
  MONGODB_URI,
  PORT
}