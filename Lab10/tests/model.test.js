const model = require("../SRC/model.cjs");
let initial;
beforeAll(() => { initial = model.seed(); });
test("registration creates a user, rejects duplicates, and verifies password", () => {
  const result = model.register(initial, {name:"Иван",email:"ivan@example.test",password:"Password123"});
  expect(result.user.role).toBe("user");
  expect(result.user.passwordHash).not.toBe("Password123");
  expect(model.login(result.db,"IVAN@example.test","Password123").id).toBe(result.user.id);
  expect(() => model.login(result.db,"ivan@example.test","incorrect")).toThrow();
  expect(() => model.register(result.db, {name:"Иван",email:"ivan@example.test",password:"Password123"})).toThrow();
});
test("participant may edit only their profile; admin can edit another user", () => {
  const db=model.editProfile(initial,"demo",{name:"Новое имя",role:"admin"});
  expect(model.getUser(db,"demo").name).toBe("Новое имя");
  expect(model.getUser(db,"demo").role).toBe("user");
  expect(() => model.editUser(db,"demo","maria",{name:"Подмена"})).toThrow();
  expect(model.getUser(model.editUser(db,"admin","maria",{name:"Мария Новая"}),"maria").name).toBe("Мария Новая");
  expect(() => model.editUser(db,"admin","admin",{role:"user"})).toThrow();
});
test("only administrators can add an exchange; fields are validated", () => {
  const event={name:"Тест",description:"Тестовый обмен",category:"Подарки",date:"2026-12-30",budget:1000};
  expect(() => model.addEvent(initial,"demo",event)).toThrow();
  expect(() => model.addEvent(initial,"admin",{...event,budget:-1})).toThrow();
  expect(model.addEvent(initial,"admin",event).events).toHaveLength(4);
});
test("join, duplicate prevention and cancellation", () => {
  let db=model.joinEvent(initial,"demo","books");
  expect(db.events.find(e=>e.id==="books").participants).toEqual(["demo"]);
  expect(() => model.joinEvent(db,"demo","books")).toThrow();
  db=model.leaveEvent(db,"demo","books");
  expect(db.events.find(e=>e.id==="books").participants).toHaveLength(0);
  expect(() => model.joinEvent(db,null,"books")).toThrow();
});
test("draw assigns all participants uniquely and never to themselves", () => {
  let db=model.register(initial,{name:"Лена",email:"lena@test.example",password:"Password123"});
  db=model.joinEvent(db.db,db.user.id,"classic");
  expect(() => model.drawEvent(db,"demo","classic")).toThrow();
  expect(() => model.drawEvent(db,"admin","books")).toThrow();
  db=model.drawEvent(db,"admin","classic",()=>0.5);
  const event=db.events.find(e=>e.id==="classic");
  expect(new Set(Object.values(event.assignments)).size).toBe(event.participants.length);
  for(const person of event.participants) expect(event.assignments[person]).not.toBe(person);
  expect(model.getRecipient(db,"demo","classic")).toHaveProperty("name");
  expect(() => model.leaveEvent(db,"demo","classic")).toThrow();
  expect(() => model.drawEvent(db,"admin","classic")).toThrow();
});
