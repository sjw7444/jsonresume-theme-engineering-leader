const
  fs = require('fs'),
  handlebars = require('handlebars');

handlebars.registerHelper({
  isArray: function (value) {
    return Array.isArray(value);
  },
  // Prefix bare hostnames with https:// but leave URLs that already carry a scheme alone.
  withScheme: function (url) {
    if (typeof url !== 'string') return '';
    return /^[a-z][a-z0-9+.-]*:\/\//i.test(url) ? url : 'https://' + url;
  }
});

function render(resume) {
  let dir = __dirname,
    css = fs.readFileSync(dir + '/style.css', 'utf-8'),
    template = fs.readFileSync(dir + '/resume.hbs', 'utf-8');

  // inline the CSS to avoid path related issues while developing
  const compiled = handlebars.compile(template);
  return compiled({ resume: resume, style: `<style>${css}</style>` });
}

module.exports = {
  render: render,
  pdfRenderOptions: {
    format: 'A4',
    mediaType: 'print',
  },
};
