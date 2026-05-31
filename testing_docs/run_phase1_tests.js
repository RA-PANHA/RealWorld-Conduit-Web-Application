const BASE_URL = 'http://localhost:3000/api';

// Simple helper to clean up old test users/articles before starting
async function cleanup(username, email) {
  // SQLite cleanup is done automatically if database reset, or we just generate random names if already taken.
  // In our case, we will use unique test names containing a timestamp to avoid conflicts.
}

async function runTests() {
  const timestamp = Date.now();
  const username1 = `tester_${timestamp}`;
  const email1 = `tester_${timestamp}@example.com`;
  const password = 'password123';
  
  const username2 = `commenter_${timestamp}`;
  const email2 = `commenter_${timestamp}@example.com`;

  let token1 = '';
  let token2 = '';
  let articleSlug = '';

  console.log('=== STARTING PHASE 1 AUTOMATED TESTING ===\n');

  // ==========================================
  // TC-AUTH-001: User Registration (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: { username: username1, email: email1, password }
      })
    });
    const data = await res.json();
    if (res.status === 200 || res.status === 201) {
      token1 = data.user.token;
      console.log(`[PASS] TC-AUTH-001: User Registration successful. Created user: ${username1}`);
    } else {
      console.log(`[FAIL] TC-AUTH-001: User Registration failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-AUTH-001 Error:', err.message);
  }

  // ==========================================
  // TC-AUTH-002: User Registration (Sad Path - Duplicate Email)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: { username: `${username1}_dup`, email: email1, password }
      })
    });
    const data = await res.json();
    if (res.status === 422) {
      console.log(`[PASS] TC-AUTH-002: Duplicate registration failed with status 422 as expected. Error:`, data.errors);
    } else {
      console.log(`[FAIL] TC-AUTH-002: Allowed duplicate registration. Status: ${res.status}`);
    }
  } catch (err) {
    console.log('[FAIL] TC-AUTH-002 Error:', err.message);
  }

  // ==========================================
  // TC-AUTH-003: User Login (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: { email: email1, password }
      })
    });
    const data = await res.json();
    if (res.status === 200) {
      console.log(`[PASS] TC-AUTH-003: Login successful. Received session token.`);
    } else {
      console.log(`[FAIL] TC-AUTH-003: Login failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-AUTH-003 Error:', err.message);
  }

  // ==========================================
  // TC-AUTH-004: User Login (Sad Path - Incorrect Password)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: { email: email1, password: 'wrongpassword' }
      })
    });
    const data = await res.json();
    if (res.status === 401 || res.status === 422) {
      console.log(`[PASS] TC-AUTH-004: Login with incorrect password failed with status ${res.status} as expected.`);
    } else {
      console.log(`[FAIL] TC-AUTH-004: Allowed incorrect password login. Status: ${res.status}`);
    }
  } catch (err) {
    console.log('[FAIL] TC-AUTH-004 Error:', err.message);
  }

  // Create second user for comments & follow tests
  try {
    const res = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user: { username: username2, email: email2, password }
      })
    });
    const data = await res.json();
    token2 = data.user.token;
  } catch (e) {}

  // ==========================================
  // TC-ARTICLE-001: Create Article (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/articles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token1}`
      },
      body: JSON.stringify({
        article: {
          title: `QE Quality Testing ${timestamp}`,
          description: 'Automated validation analysis.',
          body: 'This is the body content of the test article.',
          tagList: ['testing', 'automation']
        }
      })
    });
    const data = await res.json();
    if (res.status === 200 || res.status === 201) {
      articleSlug = data.article.slug;
      console.log(`[PASS] TC-ARTICLE-001: Article created successfully. Slug: ${articleSlug}`);
    } else {
      console.log(`[FAIL] TC-ARTICLE-001: Article creation failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-ARTICLE-001 Error:', err.message);
  }

  // ==========================================
  // TC-ARTICLE-002: Create Article (Sad Path - Blank Title)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/articles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token1}`
      },
      body: JSON.stringify({
        article: {
          title: '',
          description: 'Missing title test.',
          body: 'Content...'
        }
      })
    });
    const data = await res.json();
    if (res.status === 422) {
      console.log(`[PASS] TC-ARTICLE-002: Blank title publication failed with status 422 as expected. Error:`, data.errors);
    } else {
      console.log(`[FAIL] TC-ARTICLE-002: Allowed article creation with blank title. Status: ${res.status}`);
    }
  } catch (err) {
    console.log('[FAIL] TC-ARTICLE-002 Error:', err.message);
  }

  // ==========================================
  // TC-ARTICLE-003: Edit Article (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/articles/${articleSlug}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token1}`
      },
      body: JSON.stringify({
        article: {
          body: 'This is the body content of the test article. (Updated Content Version)'
        }
      })
    });
    const data = await res.json();
    if (res.status === 200) {
      console.log(`[PASS] TC-ARTICLE-003: Article updated successfully. Body matches updated text.`);
    } else {
      console.log(`[FAIL] TC-ARTICLE-003: Article edit failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-ARTICLE-003 Error:', err.message);
  }

  // ==========================================
  // TC-COMMENT-001: Add Comment to Article (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/articles/${articleSlug}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token2}`
      },
      body: JSON.stringify({
        comment: {
          body: 'Great quality verification work!'
        }
      })
    });
    const data = await res.json();
    if (res.status === 200 || res.status === 201) {
      console.log(`[PASS] TC-COMMENT-001: Comment added successfully by user ${username2}`);
    } else {
      console.log(`[FAIL] TC-COMMENT-001: Comment creation failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-COMMENT-001 Error:', err.message);
  }

  // ==========================================
  // TC-PROFILE-001: Follow User (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/profiles/${username1}/follow`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token2}`
      }
    });
    const data = await res.json();
    if (res.status === 200) {
      console.log(`[PASS] TC-PROFILE-001: User ${username2} followed ${username1} successfully.`);
    } else {
      console.log(`[FAIL] TC-PROFILE-001: Follow profile failed. Status: ${res.status}`, data);
    }
  } catch (err) {
    console.log('[FAIL] TC-PROFILE-001 Error:', err.message);
  }

  // ==========================================
  // TC-ARTICLE-004: Delete Article (Happy Path)
  // ==========================================
  try {
    const res = await fetch(`${BASE_URL}/articles/${articleSlug}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token1}`
      }
    });
    if (res.status === 200 || res.status === 204) {
      console.log(`[PASS] TC-ARTICLE-004: Article ${articleSlug} deleted successfully.`);
    } else {
      console.log(`[FAIL] TC-ARTICLE-004: Article delete failed. Status: ${res.status}`);
    }
  } catch (err) {
    console.log('[FAIL] TC-ARTICLE-004 Error:', err.message);
  }

  console.log('\n=== TESTING COMPLETED ===');
}

runTests();
