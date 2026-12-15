# infrastructure/clients

HTTP clients over @atlas/platform-http: timeout, bounded retry, trace propagation.

**Belongs here**
- code that serves this screen slice only

**Does NOT belong here**
- retry storms (bounded retries + jitter only), credentials in code

**TODO(you)**
- [ ] implement when this slice is built (stage 5)
