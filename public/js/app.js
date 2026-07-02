/**
 * public/js/app.js — Vue 3 Application (ฉบับนักเรียน ~30%)
 *
 * ✅ เตรียมไว้: State, Computed, api(), login(), logout(), checkLogin(), setDefaultPage(), resultBadge()
 * 📝 นักเรียนต้องเขียน: ฟังก์ชัน loadXxx / saveXxx / openXxx ทั้งหมด (ดู TODO)
 */
const { createApp, ref, reactive, computed } = Vue;
const TOKEN_KEY = 'bpes_token';

createApp({
  setup() {

    // ═══════════════════════════════════
    //  ✅ State หลัก — เตรียมไว้แล้ว
    // ═══════════════════════════════════
    const token   = ref(localStorage.getItem(TOKEN_KEY) || '');
    const user    = ref(null);
    const loading = ref(false);
    const page    = ref('');

    const loginForm  = reactive({ username: '', password: '' });
    const loginError = ref('');

    const currentYear = new Date().getFullYear();
    const evalYears   = [currentYear + 1, currentYear, currentYear - 1, currentYear - 2];
    const evalYear     = ref(currentYear);
    const reportYear   = ref(currentYear);

    // Admin data
    const criteria = ref([]);
    const users    = ref([]);
    const report   = ref([]);

    // Evaluatee data
    const selfRows     = ref([]);
    const selfInputs   = reactive({});
    const selfEvidence = reactive({});
    const selfMsg      = ref('');

    // Evaluator data
    const evaluatees      = ref([]);
    const detail          = reactive({ evaluatee: null, criteria: [], summary: null });
    const scoreInputs     = reactive({});
    const overallFeedback = ref('');
    const detailMsg       = ref('');

    // Modal state (admin)
    const critModal = reactive({ show: false, isEdit: false, editId: null, error: '' });
    const critForm  = reactive({ name: '', description: '' });

    const userModal = reactive({ show: false, isEdit: false, editId: null, error: '' });
    const userForm  = reactive({ username: '', password: '', full_name: '', role: 'evaluatee', department: '', position: '' });

    // ═══════════════════════════════════
    //  ✅ Computed — เตรียมไว้แล้ว
    // ═══════════════════════════════════
    const roleLabel = computed(() => roleText(user.value?.role));
    const allCriteriaScored = computed(() =>
      detail.criteria.length > 0 && detail.criteria.every(r => r.evaluator_score !== null && r.evaluator_score !== undefined)
    );

    // ✅ Helper — แปลง role string เป็นภาษาไทย
    function roleText(role) {
      return {
        admin:     'ฝ่ายบุคลากร (Admin)',
        evaluatee: 'ผู้รับการประเมิน',
        evaluator: 'กรรมการผู้ประเมิน',
      }[role] || role;
    }

    // ═══════════════════════════════════
    //  ✅ api() — แนบ JWT Token ทุก request
    //  การใช้งาน: await api('GET', '/api/...') หรือ await api('POST', '/api/...', { body })
    // ═══════════════════════════════════
    async function api(method, url, body = null) {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (token.value) opts.headers.Authorization = `Bearer ${token.value}`;
      if (body) opts.body = JSON.stringify(body);

      const res  = await fetch(url, opts);
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.status === 'error') throw new Error(json.message || 'เกิดข้อผิดพลาด');
      return json.data;
    }

    // ═══════════════════════════════════
    //  ✅ Auth — เตรียมไว้แล้ว
    // ═══════════════════════════════════

    // ตรวจสอบ token ที่บันทึกไว้เมื่อโหลดหน้า
    async function checkLogin() {
      if (!token.value) return;
      try {
        user.value = await api('GET', '/api/auth/me');
        setDefaultPage();
        await loadInitialData();
      } catch (_) {
        token.value = '';
        localStorage.removeItem(TOKEN_KEY);
      }
    }

    // เข้าสู่ระบบ: ส่ง username/password ไป POST /api/auth/login
    async function login() {
      loginError.value = '';
      loading.value    = true;
      try {
        const data = await api('POST', '/api/auth/login', loginForm);
        token.value = data.token;
        localStorage.setItem(TOKEN_KEY, data.token);
        user.value = data.user;
        setDefaultPage();
        await loadInitialData();
      } catch (e) {
        loginError.value = e.message;
      } finally {
        loading.value = false;
      }
    }

    // ออกจากระบบ: ล้าง token และ state
    function logout() {
      token.value = '';
      user.value  = null;
      localStorage.removeItem(TOKEN_KEY);
      loginForm.username = '';
      loginForm.password = '';
    }

    // กำหนดหน้าแรกตาม role
    function setDefaultPage() {
      if (user.value.role === 'admin')     page.value = 'criteria';
      if (user.value.role === 'evaluatee') page.value = 'self';
      if (user.value.role === 'evaluator') page.value = 'evaluatees';
    }

    // โหลดข้อมูลแรกตาม role
    async function loadInitialData() {
      if (user.value.role === 'admin')     await Promise.all([loadCriteria(), loadUsers()]);
      if (user.value.role === 'evaluatee') await loadSelfEval();
      if (user.value.role === 'evaluator') await loadEvaluatees();
    }

    // ═══════════════════════════════════
    //  ✅ Navigation — เตรียมไว้แล้ว
    // ═══════════════════════════════════
    async function gotoPage(p) {
      page.value = p;
      if (p === 'criteria')   await loadCriteria();
      if (p === 'users')      await loadUsers();
      if (p === 'report')     await loadReport();
      if (p === 'self')       await loadSelfEval();
      if (p === 'evaluatees') await loadEvaluatees();
    }

    // ═══════════════════════════════════
    //  TODO A: loadCriteria()
    //  ────────────────────────────────────────
    //  เรียก GET /api/criteria แล้วเก็บผลใน criteria.value
    //  ถ้า error ให้ console.error(e)
    // ═══════════════════════════════════
    async function loadCriteria() {
      // TODO: criteria.value = await api('GET', '/api/criteria')
    }

    // ═══════════════════════════════════
    //  TODO B: openAddCrit() และ openEditCrit(c)
    //  ────────────────────────────────────────
    //  openAddCrit:  reset critForm, ตั้ง critModal.isEdit=false, critModal.show=true
    //  openEditCrit: copy ค่า name/description จาก c ไป critForm, ตั้ง isEdit=true, editId=c.id
    // ═══════════════════════════════════
    function openAddCrit() {
      // TODO
    }

    function openEditCrit(c) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO C: saveCriteria()
    //  ────────────────────────────────────────
    //  ถ้า critModal.isEdit → PUT /api/criteria/:editId
    //  ถ้าไม่ใช่ → POST /api/criteria
    //  ส่ง { ...critForm } เป็น body
    //  แล้ว critModal.show = false, loadCriteria()
    //  ถ้า error → critModal.error = e.message
    // ═══════════════════════════════════
    async function saveCriteria() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO D: deleteCriteria(c)
    //  ────────────────────────────────────────
    //  confirm ก่อน แล้ว DELETE /api/criteria/:c.id
    //  แล้ว loadCriteria()
    // ═══════════════════════════════════
    async function deleteCriteria(c) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO E: loadUsers()
    //  ────────────────────────────────────────
    //  GET /api/users แล้วเก็บใน users.value
    // ═══════════════════════════════════
    async function loadUsers() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO F: openAddUser() และ openEditUser(u)
    //  ────────────────────────────────────────
    //  คล้าย openAddCrit/openEditCrit แต่ใช้ userForm + userModal
    // ═══════════════════════════════════
    function openAddUser() {
      // TODO
    }

    function openEditUser(u) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO G: saveUser()
    //  ────────────────────────────────────────
    //  ถ้า isEdit → PUT /api/users/:editId
    //  ถ้าไม่ใช่ → POST /api/users
    //  ส่ง { ...userForm } แล้ว loadUsers()
    // ═══════════════════════════════════
    async function saveUser() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO H: deleteUser(u)
    //  ────────────────────────────────────────
    //  DELETE /api/users/:u.id แล้ว loadUsers()
    // ═══════════════════════════════════
    async function deleteUser(u) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO I: loadReport()
    //  ────────────────────────────────────────
    //  GET /api/report?year=reportYear.value
    //  เก็บใน report.value
    // ═══════════════════════════════════
    async function loadReport() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO J: loadSelfEval()
    //  ────────────────────────────────────────
    //  GET /api/evaluations/me?year=evalYear.value
    //  เก็บ rows ใน selfRows.value
    //  วน rows.forEach: ตั้ง selfInputs[r.criterion_id] = r.self_score || ''
    //                        selfEvidence[r.criterion_id] = r.evidence_url || ''
    // ═══════════════════════════════════
    async function loadSelfEval() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO K: saveSelf(row)
    //  ────────────────────────────────────────
    //  PUT /api/evaluations/me ส่ง:
    //    { criterion_id: row.criterion_id,
    //      self_score: parseInt(selfInputs[row.criterion_id]),
    //      evidence_url: selfEvidence[row.criterion_id] || '',
    //      eval_year: evalYear.value }
    //  แล้ว selfMsg.value = `บันทึก "${row.criterion_name}" สำเร็จ`
    //  setTimeout ล้าง selfMsg หลัง 2500ms แล้ว loadSelfEval()
    // ═══════════════════════════════════
    async function saveSelf(row) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO L: loadEvaluatees()
    //  ────────────────────────────────────────
    //  GET /api/evaluations/evaluatees?year=evalYear.value
    //  เก็บใน evaluatees.value
    // ═══════════════════════════════════
    async function loadEvaluatees() {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO M: openEvaluateeDetail(e)
    //  ────────────────────────────────────────
    //  GET /api/evaluations/:e.id?year=evalYear.value
    //  เก็บผลใน detail.evaluatee, detail.criteria, detail.summary
    //  วน data.criteria.forEach: ตั้ง scoreInputs[r.criterion_id] = r.evaluator_score || ''
    //  ตั้ง overallFeedback.value = data.summary?.overall_feedback || ''
    //  เปลี่ยน page.value = 'evaluate-detail'
    // ═══════════════════════════════════
    async function openEvaluateeDetail(e) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO N: saveEvaluatorScore(row)
    //  ────────────────────────────────────────
    //  PUT /api/evaluations/:detail.evaluatee.id ส่ง:
    //    { criterion_id: row.criterion_id,
    //      evaluator_score: parseInt(scoreInputs[row.criterion_id]),
    //      eval_year: evalYear.value }
    //  แล้ว detailMsg.value = `บันทึก "${row.criterion_name}" สำเร็จ`
    //  โหลด detail ใหม่: GET /api/evaluations/:detail.evaluatee.id?year=evalYear.value
    // ═══════════════════════════════════
    async function saveEvaluatorScore(row) {
      // TODO
    }

    // ═══════════════════════════════════
    //  TODO O: submitEvaluation()
    //  ────────────────────────────────────────
    //  1. ตรวจ allCriteriaScored.value ก่อน (alert ถ้ายังไม่ครบ)
    //  2. POST /api/evaluations/:detail.evaluatee.id/submit ส่ง:
    //       { overall_feedback: overallFeedback.value, eval_year: evalYear.value }
    //  3. alert 'ยืนยันและส่งผลการประเมินสำเร็จ'
    //  4. loadEvaluatees() แล้ว page.value = 'evaluatees'
    // ═══════════════════════════════════
    async function submitEvaluation() {
      // TODO
    }

    // ═══════════════════════════════════
    //  ✅ UI Helper — เตรียมไว้แล้ว
    // ═══════════════════════════════════
    function resultBadge(result) {
      return {
        'ดีเยี่ยม':      'bg-success',
        'ดี':            'bg-primary',
        'ผ่าน':          'bg-warning text-dark',
        'ไม่ผ่าน':       'bg-danger',
        'ยังไม่ประเมิน': 'bg-secondary',
      }[result] ?? 'bg-secondary';
    }

    // ═══════════════════════════════════
    //  ✅ Init
    // ═══════════════════════════════════
    checkLogin();

    return {
      user, loading, page,
      loginForm, loginError,
      evalYears, evalYear, reportYear, roleLabel, roleText,
      criteria, users, report,
      selfRows, selfInputs, selfEvidence, selfMsg,
      evaluatees, detail, scoreInputs, overallFeedback, detailMsg,
      critModal, critForm,
      userModal, userForm,
      allCriteriaScored,
      // methods
      login, logout, gotoPage,
      openAddCrit, openEditCrit, saveCriteria, deleteCriteria,
      openAddUser, openEditUser, saveUser, deleteUser,
      loadReport,
      loadSelfEval, saveSelf,
      loadEvaluatees, openEvaluateeDetail, saveEvaluatorScore, submitEvaluation,
      resultBadge,
    };
  }
}).mount('#app');
