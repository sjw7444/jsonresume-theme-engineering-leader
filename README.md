# jsonresume-theme-engineering-leader

[![Publish to npm](https://github.com/sjw7444/jsonresume-theme-engineering-leader/actions/workflows/publish.yml/badge.svg)](https://github.com/sjw7444/jsonresume-theme-engineering-leader/actions/workflows/publish.yml) [![NPM Version](https://img.shields.io/npm/v/jsonresume-theme-engineering-leader)](https://www.npmjs.com/package/jsonresume-theme-engineering-leader)

This is the engineering theme for [JSON Resume](http://jsonresume.org/), based off of [jsonresume-theme-engineering](https://github.com/skoenig/jsonresume-theme-engineering) and aims to implement the best practices for [engineering resumes](https://www.reddit.com/r/EngineeringResumes/wiki/index/). The original version was intended for [senior/staff level engineers](https://www.reddit.com/r/EngineeringResumes/wiki/index/#wiki_senior_engineers_and_above_.2810.2B_yoe.29) but this version is modified for CTOs/VPs/Directors.

It handles locations of jobs and allows for nested bullets but it renders dates exactly as provided as if they are strings.

## Using this theme

This theme is available on NPM as [jsonresume-theme-engineering-leader](https://www.npmjs.com/package/jsonresume-theme-engineering-leader) and can be installed by running `npm install jsonresume-theme-engineering-leader`.

If you are building your resume from a resume.json file with [resumed](https://github.com/rbardini/resumed), run `resumed render resume.json --theme jsonresume-theme-engineering-leader` (or `resumed export ...` for a PDF). It also still works with `resume-cli`: `resume export --theme engineering-leader`.

## Example Resume

<p align="center">
  <kbd>
    <img src="https://github.com/sjw7444/jsonresume-theme-engineering-leader/blob/main/examples/example-resume.png?raw=true" alt="Richard Hendriks Resume"/>
  </kbd>
</p>

## Getting started with Development

To get started with theme development, this is what you'll need (Node 24 or newer, see `.nvmrc`):

- [node.js](http://howtonode.org/how-to-install-nodejs)
- [npm](http://howtonode.org/introduction-to-npm)

If you're on Linux, you can simply run:

```bash
sudo apt-get install nodejs npm
```

Or if you're on OSX and got [Homebrew](http://brew.sh/) installed:

```bash
brew install node
```

### Install npm packages

We need to install the dependencies:

```bash
npm install
```

## Rendering and PDF Export

Development uses [resumed](https://github.com/rbardini/resumed) and the example resume in `examples/`:

```bash
npm test                # smoke-test the theme against the example resume
npm run export-html     # writes examples/example-resume.html
npm run export-pdf      # writes examples/example-resume.pdf (uses Puppeteer's Chrome)
```

The VS Code launch configuration (F5) runs `npm run export-html`.

## License

Available under [the MIT license](http://mths.be/mit).

## About & Contributing

This is a very small personal project but feel free to contribute and I will do my best to merge fixes and contributions.

### Notes

To make the example png, follow the steps below (and then rename and `-1` page extensions):

1. Install `brew install poppler`
2. Run `pdftoppm -png examples/example-resume.pdf examples/example-resume`
