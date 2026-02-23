module.exports = {
  options: {
    sourceMap: true
  },
  app: {
    src: ['tmp/transpiled/app/**/*.js'],
    dest: 'tmp/result/assets/app.js',
  },

  config: {
    src: ['tmp/result/config/**/*.js'],
    dest: 'tmp/result/assets/config.js',
  },

  test: {
    src: 'tmp/transpiled/tests/**/*.js',
    dest: 'tmp/result/tests/tests.js',
  },
};
