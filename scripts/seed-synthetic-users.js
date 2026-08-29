/*
  Vision360 staging seed
  Generates 300 clearly-marked synthetic TEST users for development/staging only.
  These accounts must never be presented as real people or counted as public engagement.
*/

const firstNames = ['Amani','Grâce','Sarah','Daniel','Esther','Junior','Naomi','Chris','Déborah','Patrick','Merveille','Joël','Rebecca','David','Ruth','Samuel','Priscille','Nathan','Michaël','Gloria'];
const lastNames = ['Kabamba','Ilunga','Mbuyi','Kasongo','Kalala','Tshibangu','Mwamba','Kanku','Mulumba','Lukusa','Ngoy','Mputu','Kabasele','Mukendi','Kalonji','Banza','Makengo','Kisimba','Luyeye','Mbala'];
const interests = ['IA','Marketing','Communication','Audiovisuel','Business','Entrepreneuriat','Musique','Gospel','Bricolage','Maison'];

function pick(arr, i, salt=0) {
  return arr[(i * 7 + salt * 11) % arr.length];
}

function buildSyntheticUsers(count = 300) {
  return Array.from({ length: count }, (_, idx) => {
    const i = idx + 1;
    const first = pick(firstNames, i, 1);
    const last = pick(lastNames, i, 2);
    return {
      id: `synthetic-user-${String(i).padStart(3, '0')}`,
      displayName: `${first} ${last}`,
      username: `test_${first.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}_${String(i).padStart(3,'0')}`,
      email: `synthetic${String(i).padStart(3,'0')}@example.test`,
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

function buildSyntheticInteractions(users, postIds = ['post-001','post-002','post-003']) {
  const interactions = [];
  users.forEach((user, idx) => {
    const postId = postIds[idx % postIds.length];
    if (idx % 2 === 0) interactions.push({ userId: user.id, postId, type: 'like', isSynthetic: true, environment: 'staging' });
    if (idx % 5 === 0) interactions.push({ userId: user.id, postId, type: 'save', isSynthetic: true, environment: 'staging' });
    if (idx % 9 === 0) interactions.push({ userId: user.id, postId, type: 'comment', body: `[TEST] Interaction synthétique ${idx + 1}`, isSynthetic: true, environment: 'staging' });
  });
  return interactions;
}

const users = buildSyntheticUsers(300);
const interactions = buildSyntheticInteractions(users);

console.log(JSON.stringify({ users, interactions }, null, 2));

module.exports = { buildSyntheticUsers, buildSyntheticInteractions };
