/* ================================================================
   DHS CREDENTIAL ENGINE
   Desi High School, Babesa, Thimphu, Bhutan
   ================================================================ */
'use strict';

var DHS = window.DHS = window.DHS || {};

var _KS = 'dhs_students';
var _KT = 'dhs_teachers';
var _KA = 'dhs_admin';
var _KSS = 'dhs_session';

/* Decode seed data */
function _dec(b) {
  try { return JSON.parse(atob(b)); } catch(e) { return null; }
}

var _SD = "W3siaWQiOiAiREhTLTIwMjQtMDEwMSIsICJwYXNzd29yZCI6ICJTdHVkZW50QDEwMSIsICJuYW1lIjogIkRvcmppIFdhbmdjaHVrIiwgImNsYXNzIjogIlhJSSIsICJzdHJlYW0iOiAiQ29tbWVyY2UiLCAicm9sbCI6IDEsICJzZWN0aW9uIjogIkEiLCAiZGlzdHJpY3QiOiAiVGhpbXBodSIsICJnZW5kZXIiOiAiTWFsZSIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiREhTLTIwMjQtMDEwMiIsICJwYXNzd29yZCI6ICJTdHVkZW50QDEwMiIsICJuYW1lIjogIkthcm1hIFlhbmd6b20iLCAiY2xhc3MiOiAiWElJIiwgInN0cmVhbSI6ICJDb21tZXJjZSIsICJyb2xsIjogMiwgInNlY3Rpb24iOiAiQSIsICJkaXN0cmljdCI6ICJQYXJvIiwgImdlbmRlciI6ICJGZW1hbGUiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIkRIUy0yMDI0LTAxNDIiLCAicGFzc3dvcmQiOiAiU3R1ZGVudEAxNDIiLCAibmFtZSI6ICJQZW1hIExoYW1vIiwgImNsYXNzIjogIlhJSSIsICJzdHJlYW0iOiAiQ29tbWVyY2UiLCAicm9sbCI6IDE0LCAic2VjdGlvbiI6ICJBIiwgImRpc3RyaWN0IjogIlRoaW1waHUiLCAiZ2VuZGVyIjogIkZlbWFsZSIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiREhTLTIwMjQtMDE0MyIsICJwYXNzd29yZCI6ICJTdHVkZW50QDE0MyIsICJuYW1lIjogIlRlbnppbiBOb3JidSIsICJjbGFzcyI6ICJYSUkiLCAic3RyZWFtIjogIkNvbW1lcmNlIiwgInJvbGwiOiAxNSwgInNlY3Rpb24iOiAiQSIsICJkaXN0cmljdCI6ICJCdW10aGFuZyIsICJnZW5kZXIiOiAiTWFsZSIsICJzdGF0dXMiOiAiTGVhdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wMTU2IiwgInBhc3N3b3JkIjogIlN0dWRlbnRAMTU2IiwgIm5hbWUiOiAiU29uYW0gUGVsZG9uIiwgImNsYXNzIjogIlhJSSIsICJzdHJlYW0iOiAiQ29tbWVyY2UiLCAicm9sbCI6IDIyLCAic2VjdGlvbiI6ICJBIiwgImRpc3RyaWN0IjogIldhbmdkdWUiLCAiZ2VuZGVyIjogIkZlbWFsZSIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiREhTLTIwMjQtMDIwMSIsICJwYXNzd29yZCI6ICJTdHVkZW50QDIwMSIsICJuYW1lIjogIkRlY2hlbiBaYW5nbW8iLCAiY2xhc3MiOiAiWElJIiwgInN0cmVhbSI6ICJDb21tZXJjZSIsICJyb2xsIjogMjgsICJzZWN0aW9uIjogIkEiLCAiZGlzdHJpY3QiOiAiVGhpbXBodSIsICJnZW5kZXIiOiAiRmVtYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wMzAxIiwgInBhc3N3b3JkIjogIlN0dWRlbnRAMzAxIiwgIm5hbWUiOiAiVGFzaGkgRGVtYSIsICJjbGFzcyI6ICJYSSIsICJzdHJlYW0iOiAiQ29tbWVyY2UiLCAicm9sbCI6IDEsICJzZWN0aW9uIjogIkIiLCAiZGlzdHJpY3QiOiAiVGhpbXBodSIsICJnZW5kZXIiOiAiRmVtYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wMzAyIiwgInBhc3N3b3JkIjogIlN0dWRlbnRAMzAyIiwgIm5hbWUiOiAiTmFtZ2F5IERvcmppIiwgImNsYXNzIjogIlhJIiwgInN0cmVhbSI6ICJDb21tZXJjZSIsICJyb2xsIjogMiwgInNlY3Rpb24iOiAiQiIsICJkaXN0cmljdCI6ICJQYXJvIiwgImdlbmRlciI6ICJNYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wMzAzIiwgInBhc3N3b3JkIjogIlN0dWRlbnRAMzAzIiwgIm5hbWUiOiAiU29uYW0gQ2hvZGVuIiwgImNsYXNzIjogIlhJIiwgInN0cmVhbSI6ICJDb21tZXJjZSIsICJyb2xsIjogMywgInNlY3Rpb24iOiAiQiIsICJkaXN0cmljdCI6ICJUaGltcGh1IiwgImdlbmRlciI6ICJGZW1hbGUiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIkRIUy0yMDI0LTA0MDEiLCAicGFzc3dvcmQiOiAiU3R1ZGVudEA0MDEiLCAibmFtZSI6ICJSaW5jaGVuIFdhbmdtbyIsICJjbGFzcyI6ICJYSUkiLCAic3RyZWFtIjogIlNjaWVuY2UiLCAicm9sbCI6IDEsICJzZWN0aW9uIjogIkIiLCAiZGlzdHJpY3QiOiAiVGhpbXBodSIsICJnZW5kZXIiOiAiRmVtYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wNTAxIiwgInBhc3N3b3JkIjogIlN0dWRlbnRANTAxIiwgIm5hbWUiOiAiS2FybWEgVHNoZXJpbmciLCAiY2xhc3MiOiAiWElJIiwgInN0cmVhbSI6ICJBcnRzIiwgInJvbGwiOiAxLCAic2VjdGlvbiI6ICJDIiwgImRpc3RyaWN0IjogIkJ1bXRoYW5nIiwgImdlbmRlciI6ICJNYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wNjAxIiwgInBhc3N3b3JkIjogIlN0dWRlbnRANjAxIiwgIm5hbWUiOiAiVWd5ZW4gV2FuZ2NodWsiLCAiY2xhc3MiOiAiWCIsICJzdHJlYW0iOiAiR2VuZXJhbCIsICJyb2xsIjogMSwgInNlY3Rpb24iOiAiQSIsICJkaXN0cmljdCI6ICJUaGltcGh1IiwgImdlbmRlciI6ICJNYWxlIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJESFMtMjAyNC0wNzAxIiwgInBhc3N3b3JkIjogIlN0dWRlbnRANzAxIiwgIm5hbWUiOiAiUGVtYSBZYW5nY2hlbiIsICJjbGFzcyI6ICJJWCIsICJzdHJlYW0iOiAiR2VuZXJhbCIsICJyb2xsIjogMSwgInNlY3Rpb24iOiAiQSIsICJkaXN0cmljdCI6ICJQYXJvIiwgImdlbmRlciI6ICJGZW1hbGUiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIkRIUy0yMDI0LTA4MDEiLCAicGFzc3dvcmQiOiAiU3R1ZGVudEA4MDEiLCAibmFtZSI6ICJUc2hlcmluZyBEb3JqaSIsICJjbGFzcyI6ICJWSUlJIiwgInN0cmVhbSI6ICJHZW5lcmFsIiwgInJvbGwiOiAxLCAic2VjdGlvbiI6ICJBIiwgImRpc3RyaWN0IjogIldhbmdkdWUiLCAiZ2VuZGVyIjogIk1hbGUiLCAic3RhdHVzIjogIkFjdGl2ZSJ9XQ==";
var _TD = "W3siaWQiOiAiVENILTAwMSIsICJwYXNzd29yZCI6ICJUZWFjaGVyQDAwMSIsICJuYW1lIjogIk1yLiBLYXJtYSBXYW5nZGkiLCAic3ViamVjdCI6ICJBY2NvdW50YW5jeSIsICJjbGFzc2VzIjogIlhJSSBBLCBYSSBCIiwgImRlcHQiOiAiQ29tbWVyY2UiLCAicGhvbmUiOiAiNzcgNjk3IDk0OSIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiVENILTAwMiIsICJwYXNzd29yZCI6ICJUZWFjaGVyQDAwMiIsICJuYW1lIjogIk1zLiBUc2hlcmluZyBDaG9kZW4iLCAic3ViamVjdCI6ICJCdXNpbmVzcyBTdHVkaWVzIiwgImNsYXNzZXMiOiAiWElJIEEsIFhJIEEiLCAiZGVwdCI6ICJDb21tZXJjZSIsICJwaG9uZSI6ICIiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIlRDSC0wMDMiLCAicGFzc3dvcmQiOiAiVGVhY2hlckAwMDMiLCAibmFtZSI6ICJNci4gU29uYW0gVG9iZ2F5IiwgInN1YmplY3QiOiAiRWNvbm9taWNzIiwgImNsYXNzZXMiOiAiWElJIEIsIFhJIEIiLCAiZGVwdCI6ICJDb21tZXJjZSIsICJwaG9uZSI6ICIiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIlRDSC0wMDQiLCAicGFzc3dvcmQiOiAiVGVhY2hlckAwMDQiLCAibmFtZSI6ICJNcy4gRGVjaGVuIFdhbmdtbyIsICJzdWJqZWN0IjogIkVuZ2xpc2giLCAiY2xhc3NlcyI6ICJYSUkgQSwgWElJIEIiLCAiZGVwdCI6ICJFbmdsaXNoIiwgInBob25lIjogIiIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiVENILTAwNSIsICJwYXNzd29yZCI6ICJUZWFjaGVyQDAwNSIsICJuYW1lIjogIk1yLiBQaHVudHNobyBEb3JqaSIsICJzdWJqZWN0IjogIk1hdGhlbWF0aWNzIiwgImNsYXNzZXMiOiAiWElJIEEsIFggQSIsICJkZXB0IjogIkNvbW1lcmNlIiwgInBob25lIjogIiIsICJzdGF0dXMiOiAiQWN0aXZlIn0sIHsiaWQiOiAiVENILTAwNiIsICJwYXNzd29yZCI6ICJUZWFjaGVyQDAwNiIsICJuYW1lIjogIk1yLiBSaW56aW4gTmFtZ2F5IiwgInN1YmplY3QiOiAiQmlvbG9neSIsICJjbGFzc2VzIjogIlhJSSBCLCBYSSBCIiwgImRlcHQiOiAiU2NpZW5jZSIsICJwaG9uZSI6ICIiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIlRDSC0wMDciLCAicGFzc3dvcmQiOiAiVGVhY2hlckAwMDciLCAibmFtZSI6ICJQaHViIEd5ZWx0c2hlbiIsICJzdWJqZWN0IjogIlBoeXNpY3MiLCAiY2xhc3NlcyI6ICJYSUkgU2NpLCBYSSBTY2kiLCAiZGVwdCI6ICJTY2llbmNlIiwgInBob25lIjogIjE3IDUwMiA5MjgiLCAic3RhdHVzIjogIkFjdGl2ZSJ9LCB7ImlkIjogIlRDSC0wMDgiLCAicGFzc3dvcmQiOiAiVGVhY2hlckAwMDgiLCAibmFtZSI6ICJNaWdtYXIgR3llbHRzaGVuIiwgInN1YmplY3QiOiAiQ2hlbWlzdHJ5IiwgImNsYXNzZXMiOiAiWElJIFNjaSwgWEkgU2NpIiwgImRlcHQiOiAiU2NpZW5jZSIsICJwaG9uZSI6ICIxNyA2NDUgMTk0IiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJUQ0gtMDA5IiwgInBhc3N3b3JkIjogIlRlYWNoZXJAMDA5IiwgIm5hbWUiOiAiVGhpbmxleSBEaGVuZHVwIiwgInN1YmplY3QiOiAiSGlzdG9yeSIsICJjbGFzc2VzIjogIlhJSSBDLCBYSSBDLCBYIiwgImRlcHQiOiAiQXJ0cyIsICJwaG9uZSI6ICIxNyA3NjEgNzc2IiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJUQ0gtMDEwIiwgInBhc3N3b3JkIjogIlRlYWNoZXJAMDEwIiwgIm5hbWUiOiAiVGFzaGkgVGVuemluIiwgInN1YmplY3QiOiAiTWF0aGVtYXRpY3MiLCAiY2xhc3NlcyI6ICJWSUlJIEEsIElYIEEiLCAiZGVwdCI6ICJMb3dlciIsICJwaG9uZSI6ICIxNyA1ODUgNTcxIiwgInN0YXR1cyI6ICJBY3RpdmUifSwgeyJpZCI6ICJUQ0gtMDExIiwgInBhc3N3b3JkIjogIlRlYWNoZXJAMDExIiwgIm5hbWUiOiAiRHpvbmdraGEgVGVhY2hlciIsICJzdWJqZWN0IjogIkR6b25na2hhIiwgImNsYXNzZXMiOiAiQWxsIENsYXNzZXMiLCAiZGVwdCI6ICJEem9uZ2toYSIsICJwaG9uZSI6ICIiLCAic3RhdHVzIjogIkFjdGl2ZSJ9XQ==";
var _AD = "eyJ1c2VybmFtZSI6ICJwcmluY2lwYWwiLCAicGFzc3dvcmQiOiAiREhTQDIwMjYiLCAibmFtZSI6ICJQcmluY2lwYWwiLCAicm9sZSI6ICJhZG1pbiJ9";

DHS.seed = function() {
  if (!localStorage.getItem(_KA)) {
    var a = _dec(_AD); if (a) localStorage.setItem(_KA, JSON.stringify(a));
  }
  if (!localStorage.getItem(_KS)) {
    var s = _dec(_SD); if (s) localStorage.setItem(_KS, JSON.stringify(s));
  }
  if (!localStorage.getItem(_KT)) {
    var t = _dec(_TD); if (t) localStorage.setItem(_KT, JSON.stringify(t));
  }
};

DHS.getStudents = function() { return JSON.parse(localStorage.getItem(_KS) || '[]'); };
DHS.getTeachers = function() { return JSON.parse(localStorage.getItem(_KT) || '[]'); };
DHS.getAdmin    = function() { return JSON.parse(localStorage.getItem(_KA) || 'null'); };
DHS.saveStudents = function(a) { localStorage.setItem(_KS, JSON.stringify(a)); };
DHS.saveTeachers = function(a) { localStorage.setItem(_KT, JSON.stringify(a)); };
DHS.saveAdmin    = function(o) { localStorage.setItem(_KA, JSON.stringify(o)); };

DHS.setSession   = function(u) { sessionStorage.setItem(_KSS, JSON.stringify(u)); };
DHS.getSession   = function()  { return JSON.parse(sessionStorage.getItem(_KSS) || 'null'); };
DHS.clearSession = function()  { sessionStorage.removeItem(_KSS); };

DHS.loginAdmin = function(username, password) {
  var adm = DHS.getAdmin();
  if (adm && adm.username === username.trim() && adm.password === password.trim()) {
    DHS.setSession({ role:'admin', name: adm.name, username: adm.username });
    return { ok: true, user: adm };
  }
  return { ok: false, msg: 'Invalid username or password.' };
};

DHS.loginStudent = function(id, password) {
  var list = DHS.getStudents();
  var s = list.find(function(x) {
    return x.id.toLowerCase() === id.trim().toLowerCase() && x.password === password.trim();
  });
  if (!s) return { ok: false, msg: 'Invalid Student ID or password.' };
  if (s.status === 'Inactive') return { ok: false, msg: 'Your account has been deactivated. Contact the admin.' };
  DHS.setSession({ role:'student', name:s.name, id:s.id, class:s.class, stream:s.stream, section:s.section, roll:s.roll });
  return { ok: true, user: s };
};

DHS.loginTeacher = function(id, password) {
  var list = DHS.getTeachers();
  var t = list.find(function(x) {
    return x.id.toLowerCase() === id.trim().toLowerCase() && x.password === password.trim();
  });
  if (!t) return { ok: false, msg: 'Invalid Teacher ID or password.' };
  if (t.status === 'Inactive') return { ok: false, msg: 'Your account has been deactivated. Contact the admin.' };
  DHS.setSession({ role:'teacher', name:t.name, id:t.id, subject:t.subject, classes:t.classes });
  return { ok: true, user: t };
};

DHS.addStudent    = function(s) { var a=DHS.getStudents(); if(a.find(function(x){return x.id===s.id;})) return {ok:false,msg:'Student ID already exists.'}; a.push(s); DHS.saveStudents(a); return {ok:true}; };
DHS.updateStudent = function(id,u) { var a=DHS.getStudents(),i=a.findIndex(function(x){return x.id===id;}); if(i<0) return {ok:false,msg:'Not found.'}; a[i]=Object.assign(a[i],u); DHS.saveStudents(a); return {ok:true,user:a[i]}; };
DHS.deleteStudent = function(id)   { DHS.saveStudents(DHS.getStudents().filter(function(x){return x.id!==id;})); return {ok:true}; };
DHS.resetStudentPassword = function(id,pw) { return DHS.updateStudent(id,{password:pw}); };

DHS.addTeacher    = function(t) { var a=DHS.getTeachers(); if(a.find(function(x){return x.id===t.id;})) return {ok:false,msg:'Teacher ID already exists.'}; a.push(t); DHS.saveTeachers(a); return {ok:true}; };
DHS.updateTeacher = function(id,u) { var a=DHS.getTeachers(),i=a.findIndex(function(x){return x.id===id;}); if(i<0) return {ok:false,msg:'Not found.'}; a[i]=Object.assign(a[i],u); DHS.saveTeachers(a); return {ok:true,user:a[i]}; };
DHS.deleteTeacher = function(id)   { DHS.saveTeachers(DHS.getTeachers().filter(function(x){return x.id!==id;})); return {ok:true}; };
DHS.resetTeacherPassword = function(id,pw) { return DHS.updateTeacher(id,{password:pw}); };

DHS.updateAdminCredentials = function(u,p) { var a=DHS.getAdmin(); if(u) a.username=u; if(p) a.password=p; DHS.saveAdmin(a); return {ok:true}; };
DHS.resetToDefaults = function() { localStorage.removeItem(_KA); localStorage.removeItem(_KS); localStorage.removeItem(_KT); DHS.seed(); };

DHS.seed();
