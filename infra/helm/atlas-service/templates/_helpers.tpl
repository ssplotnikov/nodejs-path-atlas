{{/* infra/helm/atlas-service/templates/_helpers.tpl */}}
{{- define "atlas-service.fullname" -}}
{{ .Release.Name }}-{{ .Chart.Name }}
{{- end -}}

{{- define "atlas-service.labels" -}}
app: {{ include "atlas-service.fullname" . }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
helm.sh/chart: {{ .Chart.Name }}-{{ .Chart.Version }}
{{- end -}}
