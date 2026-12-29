import { apiRequest, apiRequestTimed } from './apiClient.js';
const batch = (action, items) => apiRequestTimed(`/uav-events/batch/${action}`, {
  method: 'POST', body: { items }, mutation: action !== 'precheck'
});
export const eoWorkspaceApi = {
  video: (deviceId, options = {}) => {
    const { streamKind, ...requestOptions } = options;
    const query = streamKind ? `?stream_kind=${encodeURIComponent(streamKind)}` : '';
    return apiRequest(`/devices/${encodeURIComponent(deviceId)}/video${query}`, requestOptions);
  },
  precheck: entries => batch('precheck', entries.map(row => typeof row==='string'?{event_id:row}:{event_id:row.eventId,...(row.riskCaseId?{risk_case_id:row.riskCaseId,expected_case_version:row.riskCaseVersion}:{})})),
  verify: items => batch('verify', items),
  counter: items => batch('counter', items)
};
