# infra/k8s (stage 5+)

Plain manifests first — you must understand them before a chart hides them.
Placeholders: `__SERVICE__`, `__NAMESPACE__`, `__IMAGE__`. Copy per service, or let helm render them.

Apply order: namespace → configmap → secret (by reference) → deployment → service → hpa → pdb → netpol → ingress.

TODO(you):
- [ ] one namespace per environment; resource quotas so one service cannot starve the cluster
- [ ] default-deny NetworkPolicy, then allow only declared dependencies
- [ ] verify a rolling update with `maxUnavailable: 0` drops zero requests (load test during deploy)
