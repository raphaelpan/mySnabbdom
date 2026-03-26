const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); // 需要安装 html-webpack-plugin

module.exports =  {
    // 入口文件
    entry: './src/index.js',
    // 输出配置
    output: {
      path: path.resolve(__dirname, 'dist'),
      publicPath: '/',  // 修改为根路径，或者根据实际部署路径调整
      filename:'bundle.js',
    },
    // 模块配置
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader', // 需要安装 babel-loader 和相关预设
            options: {
              presets: ['@babel/preset-env']
            }
          }
        },
        {
          test: /\.css$/i,
          use: ["style-loader", "css-loader"], // 需要安装 style-loader 和 css-loader
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif)$/i,
          type: 'asset/resource', // 处理图片资源
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource', // 处理字体资源
        }
      ]
    },
    // 插件配置
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html', // 需要有 public/index.html 模板文件
        filename: 'index.html'
      })
    ],
    // 开发服务器配置
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'public'),
      },
      port: 9000
    },
    // 开发工具
    devtool: 'eval-source-map', // 便于调试
    // 模式设置
    mode: 'development' // 设置为开发模式
};