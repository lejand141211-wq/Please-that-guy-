
let users = JSON.parse(localStorage.getItem('renang_users') || '{}');
let currentUser = null;

function save(){ localStorage.setItem('renang_users', JSON.stringify(users)); }

function signup(){
  let n = su_name.value.trim();
  let p = su_pw.value.trim();
  if(!n || !p){ su_msg.textContent = "빈칸 금지"; return; }
  if(users[n]){ su_msg.textContent = "이미 존재하는 닉네임"; return; }
  users[n] = {pw:p, money:0};
  save();
  su_msg.textContent = "가입 완료!";
}

function login(){
  let n = li_name.value.trim();
  let p = li_pw.value.trim();
  if(!users[n]){ li_msg.textContent="존재하지 않음"; return; }
  if(users[n].pw !== p){ li_msg.textContent="비번 틀림"; return; }
  currentUser = n;
  li_msg.textContent = n + " 로그인 성공";

  if(n === "관리자"){ adminPanel.style.display="block"; }
  else adminPanel.style.display="none";

  earnBox.style.display = "block";
  updateMoney();
}

function updateMoney(){
  if(!currentUser) return;
  money.textContent = "보유 재낭: " + users[currentUser].money;
}

function earn(){
  if(!currentUser) return;
  users[currentUser].money += 1;
  save();
  updateMoney();
}

function adminGive(){
  let t = target.value.trim();
  let amt = Number(amount.value);
  if(!users[t]){ adminMsg.textContent = "유저 없음"; return; }
  users[t].money += amt;
  save();
  adminMsg.textContent = t + " 에게 " + amt + " 지급";
}
