name: CI/CD Pipeline
on:
  push:
    branches:
      - main
...
.github/workflows/
on: push
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm install
      - run: npm test
if (push_to_main) {
    run("npm install");
    run("npm test");
}
