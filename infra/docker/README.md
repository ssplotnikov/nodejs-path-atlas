# infra/docker

One template, many services. Keep them identical: a special Dockerfile is a special incident.

TODO(you):
- [ ] copy the template per package, replace `ATLAS_PKG`
- [ ] build the monolith image (stage 1) and record its size in `docs/journal`
- [ ] `.dockerignore` should exclude node_modules, dist, coverage, docs, tests
