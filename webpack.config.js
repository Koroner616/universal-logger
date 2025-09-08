const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {
    index: './src/index.js',
    'sw-logger': './src/sw-logger.js'
  },
  
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js',
    library: {
      name: 'UniversalLogger',
      type: 'umd',
      export: 'default'
    },
    globalObject: 'this',
    clean: true
  },

  externals: {
    react: {
      commonjs: 'react',
      commonjs2: 'react', 
      amd: 'react',
      root: 'React'
    },
    'react-dom': {
      commonjs: 'react-dom',
      commonjs2: 'react-dom',
      amd: 'react-dom', 
      root: 'ReactDOM'
    }
  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', { 
                targets: '> 0.25%, not dead',
                modules: false 
              }],
              ['@babel/preset-react', { 
                runtime: 'automatic' 
              }]
            ],
            plugins: ['@babel/plugin-proposal-class-properties']
          }
        }
      },
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader'
        ]
      }
    ]
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: 'universal-logger.css'
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/index.d.ts',
          to: 'index.d.ts'
        }
      ]
    })
  ],

  resolve: {
    extensions: ['.js', '.jsx']
  },

  optimization: {
    minimize: true
  }
};
