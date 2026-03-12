const http = require('http');

async function testApi() {
  const fetchLocal = (path, method = 'GET', body = null, token = null) => {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: 'localhost',
        port: 5000,
        path: '/api' + path,
        method,
        headers: {
          'Content-Type': 'application/json'
        }
      };
      if (token) options.headers['Authorization'] = `Bearer ${token}`;

      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data || '{}') });
          } catch(e) {
            resolve({ status: res.statusCode, data });
          }
        });
      });
      req.on('error', reject);
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  };

  try {
    console.log('Testing /health...');
    let res = await fetchLocal('/health');
    console.log('Health:', res.status, res.data);

    console.log('\nTesting Auth...');
    res = await fetchLocal('/auth/login', 'POST', { email: 'demo@kairox.pro', password: 'demo123' });
    console.log('Login:', res.status, res.data.user ? 'User OK' : 'No User', res.data.token ? 'Token OK' : 'No Token');
    const token = res.data.token;

    if (!token) {
      console.error('Failed to get token, stopping tests');
      return;
    }

    const endpoints = [
      { name: 'Profile', path: '/users/me' },
      { name: 'Habits', path: '/habits' },
      { name: 'Tasks', path: '/tasks' },
      { name: 'Fitness', path: '/fitness' },
      { name: 'Study', path: '/study' },
      { name: 'Sleep', path: '/sleep' },
      { name: 'Goals', path: '/goals' },
      { name: 'AI Coach', path: '/ai-coach/history' }
    ];

    for (let test of endpoints) {
      res = await fetchLocal(test.path, 'GET', null, token);
      console.log(`${test.name}:`, res.status, Array.isArray(res.data) ? `Array[${res.data.length}]` : typeof res.data);
      if (res.status !== 200) console.error(`Error on ${test.name}:`, res.data);
    }

    console.log('\nAll tests completed.');
  } catch (err) {
    console.error('Test failed:', err);
  }
}

testApi();
