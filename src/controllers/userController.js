const UserRepository = require("../repositories/userRepository");
const CreateUser = require("../usecases/createUser");
const UserDTO = require("../dto/UserDTO");

exports.createUser = async (req, res) => {
  const db = req.db;

  const repo = new UserRepository(db);
  const createUser = new CreateUser(repo);

  const user = await createUser.execute(req.body);

  const dto = new UserDTO(user);

  res.json({
    message: "User created",
    user: dto
  });
};

exports.getUsers = async (req, res) => {

  const db = req.db;
  const users = db.collection("users");

  const data = await users.find().toArray();

  res.json(data);
};