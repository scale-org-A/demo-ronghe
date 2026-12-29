import test from 'node:test';
import assert from 'node:assert/strict';
import { deviceVideoState, matchingVideoFrame } from './deviceVideoState.js';

test('real device AI video plays without pretending to have a tracking task', () => {
  const video = { device_id: 'camera-a', stream_kind: 'DEVICE_AI', status: 'DEVICE_AI', source_mode: 'live',
    simulated: false, playback_type: 'HLS', stream_id: 'stream-a', playback_url: '/api/v1/devices/camera-a/video/streams/stream-a/index.m3u8',
    task_id: null, target_id: null, metadata: { status: 'NONE', frames: [] } };
  assert.equal(deviceVideoState('camera-a', video).playable, true);
  assert.equal(deviceVideoState('camera-b', video).playable, false);
  assert.equal(deviceVideoState('camera-a', { ...video, source_mode: 'replay' }).playable, false);
  assert.equal(deviceVideoState('camera-a', { ...video, simulated: true }).playable, false);
  assert.equal(deviceVideoState('camera-a', { ...video, status: 'UNAVAILABLE' }).playable, false);
  assert.equal(matchingVideoFrame(video, video.metadata, Date.now()), null);
});

test('task AI still requires both task and target while raw video stays compatible', () => {
  const video = { device_id: 'camera', stream_kind: 'AI', status: 'AI', playback_type: 'HLS', stream_id: 'stream', playback_url: '/video' };
  assert.equal(deviceVideoState('camera', video).playable, false);
  assert.equal(deviceVideoState('camera', { ...video, task_id: 'task', target_id: 'target' }).playable, true);
  assert.equal(deviceVideoState('camera', { ...video, status: 'RAW', stream_kind: 'RAW' }).playable, true);
});
