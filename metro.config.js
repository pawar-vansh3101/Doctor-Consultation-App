const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname, {
  // Force web to use JavaScript instead of Hermes
  isCSSEnabled: true,
});

module.exports = config;
