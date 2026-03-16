const UserRepository = require("../repositories/userRepository");
const CreateUser = require("../usecases/createUser");
const GetUser = require("../usecases/GetUser");
const FindById = require("../usecases/FindById");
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

  const repo = new UserRepository(db);
  const getUser = new GetUser(repo);

  const users = await getUser.execute();

  const dto = users.map(user => new UserDTO(user));

  res.json(dto);
};

exports.findById = async (req, res) => {
  const db = req.db;
  const id = req.params.id;
  const repo = new UserRepository(db);
  const getUserById = new FindById(repo);

  const user = await getUserById.execute(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const dto = new UserDTO(user);

  res.json(dto);
};