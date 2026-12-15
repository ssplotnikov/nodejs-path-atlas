# application/use-cases

One public method per screen action; parallel upstream calls; explicit partial-failure decision.

**Belongs here**
- code that serves this screen slice only

**Does NOT belong here**
- retry/timeout policy (client owns it), caching without a decision

**TODO(you)**
- [ ] implement when this slice is built (stage 5)
