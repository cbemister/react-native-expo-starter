const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add CSS modules support
config.resolver.sourceExts.push('css');
config.transformer.babelTransformerPath = require.resolve('react-native-css-transformer');

// Add support for CSS modules
config.resolver.platforms = ['native', 'web', 'ios', 'android'];

module.exports = config;
