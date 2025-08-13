module.exports = {
  dependencies: {
    'react-native-vector-icons': {
      platforms: {
        ios: {
          project: 'ios/ShiptonPartner.xcodeproj',
          xcodeprojPath: 'ios/ShiptonPartner.xcodeproj',
          plist: [],
          libraryFolder: 'Libraries',
        },
        android: {
          sourceDir: '../node_modules/react-native-vector-icons/android',
          packageImportPath: 'import io.github.oblador.vectoricons.VectorIconsPackage;',
        },
      },
    },
  },
  assets: ['./src/assets/fonts/'],
};