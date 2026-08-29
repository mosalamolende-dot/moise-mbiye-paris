/*
  Vision360 staging seed
  - 50 synthetic profiles for development/staging simulations
  - 5 explicit TEST accounts for manual QA
  Synthetic profiles must never be presented as real people or counted as public engagement.
*/

const firstNames = ['Amani','Grâce','Sarah','Daniel','Esther','Junior','Naomi','Chris','Déborah','Patrick','Merveille','Joël','Rebecca','David','Ruth','Samuel','Priscille','Nathan','Michaël','Gloria'];
const lastNames = ['Kabamba','Ilunga','Mbuyi','Kasongo','Kalala','Tshibangu','Mwamba','Kanku','Mulumba','Lukusa','Ngoy','Mputu','Kabasele','Mukendi','Kalonji','Banza','Makengo','Kisimba','Luyeye','Mbala'];
const interests = ['IA','Marketing','Communication','Audiovisuel','Business','Entrepreneuriat','Musique','Gospel','Bricolage','Maison'];

function pick(arr, i, salt = 0) {
  return arr[(i * 7 + salt * 11) % arr.length];
}

function buildSyntheticUsers(count = 50) {
  return Array.from({ length: count }, (_, idx) => {
    const i = idx + 1;
    const first = pick(firstNames, i, 1);
    const last = pick(lastNames, i, 2);
    return {
      id: `synthetic-user-${String(i).padStart(3, '0')}`,
      displayName: `${first} ${last}`,
      username: `synthetic_${String(i).padStart(3, '0')}`,
      email: `synthetic${String(i).padStart(3, '0')}@example.test`,
      avatarSeed: `vision360-${i}`,
      interests: [pick(interests, i, 1), pick(interests, i, 4), pick(interests, i, 7)],
      role: 'member',
      status: 'active',
      environment: 'staging',
      isSynthetic: true,
      publicEngagementEligible: false,
      createdAt: new Date(Date.UTC(2026, 7, 29, 8, i % 60, 0)).toISOString()
    };
  });
}

function buildTestAccounts() {
  return Array.from({ length: 5 }, (_, idx) => {
    const i = idx + 1;
    return {
      id: `qa-test-user-${String(i).padStart(2, '0')}`,
      displayName: `Compte Test ${i}`,
      username: `vision360_test_${i}`,
      email: `vision360.test${i}@example.test`,
      role: i === 1 ? 'admin-test' : 'member-test',
      status: 'active',
      environment: 'staging',
      isTestAccount: true,
      isSynthetic: false,
      publicEngagementEligible: false,
      createdAt: new Date(Date.UTC(2026, 7, 29, 9, i, 0)).toISOString()
    };
  });
}

function buildSyntheticInteractions(users, postIds = ['post-001','post-002','post-003']) {
  const interactions = [];
  users.forEach((user, idx) => {
    const postId = postIds[idx % postIds.length];
    if (idx % 2 === 0) interactions.push({ userId: user.id, postId, type: 'like', isSynthetic: true, environment: 'staging', publicEligible: false });
    if (idx % 5 === 0) interactions.push({ userId: user.id, postId, type: 'save', isSynthetic: true, environment: 'staging', publicEligible: false });
    if (idx % 9 === 0) interactions.push({ userId: user.id, postId, type: 'comment', body: `[TEST] Interaction synthétique ${idx + 1}`, isSynthetic: true, environment: 'staging', publicEligible: false });
  });
  return interactions;
}

const syntheticUsers = buildSyntheticUsers(50);
const testAccounts = buildTestAccounts();
const interactions = buildSyntheticInteractions(syntheticUsers);

console.log(JSON.stringify({ syntheticUsers, testAccounts, interactions }, null, 2));

module.exports = { buildSyntheticUsers, buildTestAccounts, buildSyntheticInteractions };
