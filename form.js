// 학생 화면(index.html)과 교사 화면(admin.html)이 함께 쓰는 문항 정의
(function () {
  'use strict';
  var F = {
    title: '동아리 성장 탐구 보고서',
    club: '파우스트',
    col: 'faust2026',
    slots: ['0', '1', '2', '3', '4', '5'],
    firebase: { apiKey: 'AIzaSyBu0eI6GhkOb4w1BrwMmmsPq3smuaBFnas', authDomain: 'project-1b074.firebaseapp.com', projectId: 'project-1b074', appId: '1:621182089213:web:57863be4ba07dd8cf40b94' },
    topic: { k: 'topic', t: '나의 탐구 주제', q: '세 활동을 하며 가장 관심이 간 주제를 한 문장으로 쓰세요.' },
    acts: [
      { k: 'a1', t: '통일 논술 문제', short: '통일 논술', d: '논술 문제를 읽고 내 답안을 쓴 활동', qs: [
        { k: 'a1_1', t: '논제', q: '어떤 문제를 풀었나요?', rows: 2 },
        { k: 'a1_2', t: '나의 주장과 근거', q: '내 결론은 무엇이고, 제시문·자료의 어떤 내용을 근거로 들었나요?', rows: 6 },
        { k: 'a1_3', t: '다시 쓴다면', q: '고치거나 보태고 싶은 부분과 그 까닭은 무엇인가요?', rows: 4 }] },
      { k: 'a2', t: '통일 토론', short: '통일 토론', d: '논제를 두고 의견을 나눈 활동', qs: [
        { k: 'a2_1', t: '논제와 나의 입장', q: '무엇을 두고 토론했고, 나는 어느 쪽이었나요?', rows: 2 },
        { k: 'a2_2', t: '내가 한 말과 근거', q: '실제로 내세운 주장, 질문, 반론을 구체적으로 쓰세요.', rows: 6 },
        { k: 'a2_3', t: '인상 깊었던 상대 의견', q: '그 의견을 듣고 어떻게 답했거나 생각이 달라졌나요?', rows: 4 }] },
      { k: 'a3', t: '한빛제 축제 준비', short: '한빛제 준비', d: '역할을 나누어 축제를 준비한 활동', qs: [
        { k: 'a3_1', t: '맡은 역할', q: '내가 맡은 일은 무엇인가요?', rows: 2 },
        { k: 'a3_2', t: '내가 직접 한 일', q: '준비 과정에서 낸 아이디어, 만든 것, 친구들과 협력한 일을 쓰세요.', rows: 6 },
        { k: 'a3_3', t: '결과와 돌아보기', q: '준비한 것이 어떻게 쓰였고, 아쉬운 점은 무엇인가요?', rows: 4 }] }
    ],
    grow: [
      { k: 'g1', t: '궁금했던 점', q: '세 활동 중 어떤 내용이 왜 궁금했나요? 이전 학년 생기부, 교과 수업, 독서, 진로와 이어지면 함께 쓰세요.' },
      { k: 'g2', t: '처음 생각과 달라진 생각', q: '활동 전에 잘못 알았거나 당연하게 여긴 것은 무엇이고, 무엇을 계기로 달라졌나요?' },
      { k: 'g3', t: '어려움과 해결 과정', q: '무엇이 어려웠고 어떻게 풀어 갔나요? 찾아본 자료가 있으면 출처도 쓰세요. 해결하지 못했어도 괜찮습니다.' },
      { k: 'g4', t: '활동을 통한 성장', q: '활동 전과 비교해 알게 된 것, 할 수 있게 된 것을 실제 장면을 들어 쓰세요.' },
      { k: 'g5', t: '다른 활동과의 연계', q: '새로 생긴 궁금증과, 수업·독서·진로 활동으로 이어 갈 계획을 쓰세요.' }
    ]
  };
  F.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  F.fmt = function (d) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); };
  F.rel = function (d, g) { return F.acts.filter(function (a) { return (d[g.k + '_rel'] || []).indexOf(a.k) >= 0; }).map(function (a) { return a.short; }); };
  // 빠진 칸 목록
  F.missing = function (d) {
    var out = [], has = function (k) { return String(d[k] || '').trim() !== ''; };
    if (!has('topic')) out.push({ k: 'topic', t: F.topic.t });
    var on = F.acts.filter(function (a) { return !d[a.k + '_no']; });
    if (!on.length) out.push({ k: 'a1_no', t: '참여한 활동 (하나 이상 필요)' });
    on.forEach(function (a) { a.qs.forEach(function (q) { if (!has(q.k)) out.push({ k: q.k, t: a.short + ' - ' + q.t }); }); });
    F.grow.forEach(function (g) {
      if (!has(g.k)) out.push({ k: g.k, t: g.t });
      if (!(d[g.k + '_rel'] || []).length) out.push({ k: g.k + '_rel', t: g.t + ' - 관련 활동' });
    });
    return out;
  };
  // 인쇄용 보고서 (종이 양식과 같은 구성)
  F.paper = function (sid, name, d) {
    var e = F.esc, h = '';
    h += '<h1>' + F.title + '</h1><table class="idt"><tr><th>학번</th><td>' + e(sid) + '</td><th>이름</th><td>' + e(name) + '</td><th>동아리명</th><td>' + F.club + '</td></tr></table>';
    h += '<table class="mt"><colgroup><col class="c1"><col></colgroup><tr><th>' + F.topic.t + '</th><td class="v">' + e(d.topic) + '</td></tr><tr><th colspan="2" class="sec">1. 활동 기록: 내가 실제로 한 일</th></tr>';
    F.acts.forEach(function (a) {
      var date = d[a.k + '_date'] ? '<small>활동일: ' + e(d[a.k + '_date']) + '</small>' : '';
      if (d[a.k + '_no']) { h += '<tr><th>' + a.t + '</th><td class="v">미참여</td></tr>'; return; }
      a.qs.forEach(function (q, i) {
        h += '<tr>' + (i ? '' : '<th rowspan="' + a.qs.length + '">' + a.t + date + '</th>') + '<td class="v"><b>[' + q.t + ']</b>\n' + e(d[q.k]) + '</td></tr>';
      });
    });
    h += '<tr><th colspan="2" class="sec">2. 성장 탐구: 세 활동을 돌아보며</th></tr>';
    F.grow.forEach(function (g) { h += '<tr><th>' + g.t + '</th><td class="v"><small>관련 활동: ' + e(F.rel(d, g).join(', ')) + '</small>\n' + e(d[g.k]) + '</td></tr>'; });
    return h + '</table>';
  };
  window.FORM = F;
})();
