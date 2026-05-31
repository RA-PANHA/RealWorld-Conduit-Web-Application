import http from 'k6/http';
import { sleep, check } from 'k6';

// k6 options configuration
export const options = {
  stages: [
    { duration: '10s', target: 50 }, // Ramp up from 1 to 50 virtual users (VUs)
    { duration: '20s', target: 50 }, // Stress phase: Hold at 50 VUs for 20 seconds
    { duration: '10s', target: 0 },  // Ramp down phase back to 0 VUs
  ],
  thresholds: {
    // Quality assurance criteria thresholds:
    http_req_failed: ['rate<0.01'],    // Total HTTP request failure rate must be under 1%
    http_req_duration: ['p(95)<500'], // 95% of request latency must be under 500ms
  },
};

const BASE_URL = 'http://localhost:3000/api';

export default function () {
  // Scenario 1: Fetch tags cloud
  const tagsRes = http.get(`${BASE_URL}/tags`);
  check(tagsRes, {
    'Tags response code is 200': (r) => r.status === 200,
    'Tags body is valid JSON': (r) => {
      try {
        r.json();
        return true;
      } catch (e) {
        return false;
      }
    }
  });

  sleep(1); // Think time: Pause 1 second between operations to mimic real human reading behavior

  // Scenario 2: Fetch global articles feed list
  const feedRes = http.get(`${BASE_URL}/articles?limit=10`);
  check(feedRes, {
    'Articles response code is 200': (r) => r.status === 200,
    'Articles contains json dataset': (r) => r.json().hasOwnProperty('articles'),
    'Articles list is returned': (r) => Array.isArray(r.json().articles)
  });

  sleep(1);
}
