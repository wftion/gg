const bcrypt = require("bcryptjs");

const id = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const emailOf = value => String(value || "").trim().toLowerCase();
const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const fail = message => { throw new Error(message); };
const safeProfile = data => ({
  name: String(data.name || "").trim(),
  email: emailOf(data.email),
  wish: String(data.wish || "").trim(),
});

function seed() {
  const users = [
    { id: "admin", name: "Администратор", email: "admin@santa.test", role: "admin", wish: "", passwordHash: bcrypt.hashSync("Admin123!", 10) },
    { id: "demo", name: "Алекс", email: "user@santa.test", role: "user", wish: "Буду рад красивому ежедневнику или чаю.", passwordHash: bcrypt.hashSync("User123!", 10) },
    { id: "maria", name: "Мария", email: "maria@santa.test", role: "user", wish: "Люблю книги, уютные свечи и шоколад.", passwordHash: bcrypt.hashSync("Maria123!", 10) },
  ];
  const events = [
    { id: "classic", name: "Большой новогодний обмен", description: "Классический анонимный обмен подарками: подготовьте сюрприз для случайного участника.", category: "Классика", date: "2026-12-30", budget: 1500, participants: ["demo", "maria"], assignments: null },
    { id: "books", name: "Книжный Дед Мороз", description: "Обменяйтесь книгами и откройте для себя новую историю, выбранную специально для вас.", category: "Книги", date: "2026-12-28", budget: 1000, participants: [], assignments: null },
    { id: "cozy", name: "Тёплый зимний сюрприз", description: "Создайте уютный подарок: чай, сладости, свечи или что-то сделанное своими руками.", category: "Уют", date: "2026-12-31", budget: 1200, participants: [], assignments: null },
  ];
  return { users, events };
}

function getUser(db, userId) { return db.users.find(user => user.id === userId); }
function requireUser(db, userId) { return getUser(db, userId) || fail("Войдите в аккаунт."); }
function requireAdmin(db, userId) {
  const user = requireUser(db, userId);
  if (user.role !== "admin") fail("Действие доступно только администратору.");
  return user;
}
function validateProfile(db, data, excludeId) {
  const profile = safeProfile(data);
  if (!profile.name || profile.name.length > 80) fail("Введите имя (не более 80 символов).");
  if (!validEmail(profile.email) || profile.email.length > 150) fail("Введите корректный email.");
  if (db.users.some(user => user.email === profile.email && user.id !== excludeId)) fail("Этот email уже зарегистрирован.");
  if (profile.wish.length > 500) fail("Пожелание должно содержать не более 500 символов.");
  return profile;
}
function register(db, data) {
  const profile = validateProfile(db, data);
  const password = String(data.password || "");
  if (password.length < 8 || password.length > 70 || bcrypt.truncates(password)) fail("Пароль должен содержать от 8 до 70 символов (не более 72 байт).");
  const user = { id: id(), ...profile, role: "user", passwordHash: bcrypt.hashSync(password, 10) };
  return { db: { ...db, users: [...db.users, user] }, user };
}
function login(db, email, password) {
  const user = db.users.find(item => item.email === emailOf(email));
  if (!user || !bcrypt.compareSync(String(password || ""), user.passwordHash)) fail("Неверный email или пароль.");
  return user;
}
function editProfile(db, userId, data) {
  const user = requireUser(db, userId);
  const profile = validateProfile(db, { ...user, ...data }, userId);
  return { ...db, users: db.users.map(item => item.id === userId ? { ...item, ...profile } : item) };
}
function editUser(db, actorId, targetId, data) {
  requireAdmin(db, actorId);
  const target = requireUser(db, targetId);
  const profile = validateProfile(db, { ...target, ...data }, targetId);
  const role = data.role ?? target.role;
  if (!["user", "admin"].includes(role)) fail("Недопустимая роль.");
  if (targetId === actorId && role !== "admin") fail("Нельзя снять с себя роль администратора.");
  return { ...db, users: db.users.map(item => item.id === targetId ? { ...item, ...profile, role } : item) };
}
function addEvent(db, actorId, data) {
  requireAdmin(db, actorId);
  const name = String(data.name || "").trim();
  const description = String(data.description || "").trim();
  const category = String(data.category || "").trim();
  const budget = Number(data.budget);
  const date = String(data.date || "");
  if (!name || name.length > 100 || !description || description.length > 500 || !category || category.length > 40) fail("Заполните название, категорию и описание.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) fail("Укажите правильную дату обмена.");
  if (!Number.isInteger(budget) || budget <= 0 || budget > 1000000) fail("Укажите целый положительный бюджет до 1 000 000 ₽.");
  const event = { id: id(), name, description, category, budget, date, participants: [], assignments: null };
  return { ...db, events: [...db.events, event] };
}
function getEvent(db, eventId) { return db.events.find(event => event.id === eventId) || fail("Обмен не найден."); }
function updateEvent(db, changed) { return { ...db, events: db.events.map(event => event.id === changed.id ? changed : event) }; }
function joinEvent(db, userId, eventId) {
  const user = requireUser(db, userId);
  if (user.role !== "user") fail("Для участия нужен аккаунт участника.");
  const event = getEvent(db, eventId);
  if (event.assignments) fail("Регистрация на этот обмен закрыта.");
  if (event.participants.includes(userId)) fail("Вы уже записаны на этот обмен.");
  return updateEvent(db, { ...event, participants: [...event.participants, userId] });
}
function leaveEvent(db, userId, eventId) {
  requireUser(db, userId);
  const event = getEvent(db, eventId);
  if (event.assignments) fail("Отменить участие после жеребьёвки нельзя.");
  return updateEvent(db, { ...event, participants: event.participants.filter(value => value !== userId) });
}
function drawEvent(db, actorId, eventId, random = Math.random) {
  requireAdmin(db, actorId);
  const event = getEvent(db, eventId);
  if (event.assignments) fail("Жеребьёвка уже проведена.");
  if (event.participants.length < 2) fail("Для жеребьёвки нужны как минимум два участника.");
  const shuffled = [...event.participants];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const assignments = Object.fromEntries(shuffled.map((giver, i) => [giver, shuffled[(i + 1) % shuffled.length]]));
  return updateEvent(db, { ...event, assignments });
}
function getRecipient(db, userId, eventId) {
  requireUser(db, userId);
  const event = getEvent(db, eventId);
  const recipient = getUser(db, event.assignments?.[userId]);
  return recipient ? { name: recipient.name, wish: recipient.wish } : null;
}
module.exports = { seed, getUser, register, login, editProfile, editUser, addEvent, joinEvent, leaveEvent, drawEvent, getRecipient };
