exports.createUser = async (req, res) => {

  const db = req.db;
  const users = db.collection("users");

  const result = await users.insertOne({
    name: req.body.name,
    skill: req.body.skill,
    createdAt: new Date()
  });

  res.json({
    message: "User created",
    id: result.insertedId
  });
};


exports.getUsers = async (req, res) => {

  const db = req.db;
  const users = db.collection("users");

  const data = await users.find().toArray();

  res.json(data);
};