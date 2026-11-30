// Kleine Hilfsfunktionen für das Approxon-Backend

async function request(method, path, body) {
  const options = { method: method, headers: {} };
  if (body !== undefined) {
    options.headers["content-type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  const res = await fetch(path, options);
  let data = null;
  try {
    data = await res.json();
  } catch (err) {
    data = null;
  }
  if (!res.ok) {
    let message = "Der Server ist gerade nicht erreichbar.";
    if (data !== null && data.error) {
      message = data.error;
    }
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

export function startSession(mode, level, focus) {
  return request("POST", "/api/session", { mode: mode, level: level, focus: focus });
}

export function sendAnswer(sessionId, answer, skip) {
  return request("POST", "/api/session/" + sessionId + "/answer", { answer: answer, skip: skip });
}

export function finishSession(sessionId, nickname) {
  return request("POST", "/api/session/" + sessionId + "/finish", { nickname: nickname });
}

export function getLeaderboard(mode, level, focus, range) {
  return request("GET", "/api/leaderboard?mode=" + encodeURIComponent(mode) + "&level=" + encodeURIComponent(level) + "&focus=" + encodeURIComponent(focus) + "&range=" + encodeURIComponent(range));
}
