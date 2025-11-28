const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

const projectRoot = __dirname;

// Configure watchFolders to only watch the project directory
config.watchFolders = [projectRoot];

// Ensure projectRoot is set correctly
config.projectRoot = projectRoot;

// Configure resolver to only look in project node_modules
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
];

// Block problematic paths (pnpm cache, nested node_modules)
config.resolver.blockList = [
  /.*\/\.pnpm\/.*/,
  /.*\/node_modules\/.*\/node_modules\/react-native\/.*/,
];

// Add CSS support for NativeWind
config.resolver.sourceExts.push('css');

module.exports = withNativeWind(config, { input: './global.css' });
