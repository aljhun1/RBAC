const DEMO_ACCOUNTS = Object.freeze({
  admin: Object.freeze({ password: "admin123", role: "admin" }),
  staff: Object.freeze({ password: "staff123", role: "staff" }),
  student: Object.freeze({ password: "student123", role: "student" })
});

function login(username, password) {
  if (!Object.prototype.hasOwnProperty.call(DEMO_ACCOUNTS, username)) {
    return null;
  }

  const account = DEMO_ACCOUNTS[username];
  if (password !== account.password) {
    return null;
  }

  const session = { username: username, role: account.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getDashboardPath(role) {
  if (!Object.prototype.hasOwnProperty.call(DEMO_ACCOUNTS, role)) {
    return null;
  }

  return `dashboard/${role}-dashboard.html`;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  let session;
  try {
    session = JSON.parse(savedSession);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null;
    }
    throw error;
  }

  if (!session || typeof session.username !== "string") {
    return null;
  }

  const hasAccount = Object.prototype.hasOwnProperty.call(
    DEMO_ACCOUNTS,
    session.username
  );
  return hasAccount && session.role === DEMO_ACCOUNTS[session.username].role
    ? session
    : null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
    return false;
  }

  if (session.role !== role) {
    window.location.href = `../${getDashboardPath(session.role)}`;
    return false;
  }

  return true;
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
