(function () {
  var ITEMS = [
    '모바일 화면(390px)에서 버튼·글자가 겹치지 않는지 확인',
    '다크 모드와 라이트 모드 모두 글자 대비가 충분한지 확인',
    '로그인 화면이 있다면 데모 계정이나 게스트 링크 준비',
    '에러 메시지·빈 화면 안내가 한국어/영어로 자연스러운지 확인'
  ];
  var loginView = document.getElementById('loginView');
  var appView = document.getElementById('appView');
  var logoutBtn = document.getElementById('logoutBtn');
  var loginForm = document.getElementById('loginForm');
  var guestBtn = document.getElementById('guestBtn');
  var loginErr = document.getElementById('loginErr');
  var list = document.getElementById('checkList');
  var scoreText = document.getElementById('scoreText');

  function openApp() {
    loginView.hidden = true;
    appView.hidden = false;
    logoutBtn.hidden = false;
  }
  function openLogin() {
    loginView.hidden = false;
    appView.hidden = true;
    logoutBtn.hidden = true;
  }
  function updateScore() {
    var total = ITEMS.length;
    var done = list.querySelectorAll('input:checked').length;
    scoreText.textContent = done + ' / ' + total;
  }

  ITEMS.forEach(function (label, idx) {
    var li = document.createElement('li');
    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.id = 'chk-' + idx;
    cb.addEventListener('change', updateScore);
    var lab = document.createElement('label');
    lab.htmlFor = cb.id;
    lab.textContent = label;
    lab.style.color = 'inherit';
    li.appendChild(cb);
    li.appendChild(lab);
    list.appendChild(li);
  });
  updateScore();

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = document.getElementById('email').value.trim();
    var pw = document.getElementById('password').value;
    if (em === 'demo@vibecheck.app' && pw === 'demo1234') {
      loginErr.hidden = true;
      openApp();
    } else {
      loginErr.textContent = '데모 계정: demo@vibecheck.app / demo1234';
      loginErr.hidden = false;
    }
  });
  guestBtn.addEventListener('click', openApp);
  logoutBtn.addEventListener('click', openLogin);

  document.querySelectorAll('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
      var tab = btn.getAttribute('data-tab');
      document.getElementById('tabCheck').hidden = tab !== 'check';
      document.getElementById('tabGuide').hidden = tab !== 'guide';
    });
  });

  if (new URLSearchParams(location.search).get('demo') === '1') openApp();
})();
