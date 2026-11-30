var grunt = require('grunt');

module.exports = {
  options: {
    templateBasePath: /app\//,
    templateFileExtensions: /\.(hbs|hjs|handlebars)/,
    templateRegistration: function(name, template) {
      if (template.startsWith('Ember.HTMLBars.compile(')) {
        template = template.replace(
          'Ember.HTMLBars.compile(',
          'Ember.Handlebars.compile('
        )
      }
      return grunt.config.process("define('<%= package.namespace %>/") + name + "', ['exports'], function(__exports__){ __exports__['default'] = " + template + "; });";
    }
  },
  debug: {
    options: {
      precompile: false
    },
    files: {
      "tmp/result/assets/templates.js": "app/templates/**/*.{hbs,hjs,handlebars}",
    },
    // src: "app/templates/**/*.{hbs,hjs,handlebars}",
    // dest: "tmp/result/assets/templates.js"
  },
  dist: {
    files: {
      "<%= emberTemplates.debug.dest %>": "<%= emberTemplates.debug.src %>",
    },
    // src: "<%= emberTemplates.debug.src %>",
    // dest: "<%= emberTemplates.debug.dest %>"
  }
};
