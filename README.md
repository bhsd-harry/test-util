# @bhsd/test-util

[![npm version](https://badge.fury.io/js/@bhsd%2Ftest-util.svg)](https://www.npmjs.com/package/@bhsd/test-util)
[![CodeQL](https://github.com/bhsd-harry/test-util/actions/workflows/codeql.yml/badge.svg)](https://github.com/bhsd-harry/test-util/actions/workflows/codeql.yml)

## Command line interface for unit testing

This package provides a command line interface for unit testing with
[Mocha](https://mochajs.org/)-like reporters.

```sh
npx testUtil [...options]
```

The underlying test framework is [node:test](https://nodejs.org/api/test.html),
so you can use options that `node:test` supports. However, the `--test-reporter`
option only supports the following reporters:

### progress

The `progress` reporter is the default reporter. It works like the Mocha
[progress](https://mochajs.org/reporters/progress/) reporter.

### spec

The `spec` reporter works like the Mocha [spec](https://mochajs.org/reporters/spec/)
reporter.
