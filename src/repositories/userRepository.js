const UserModel = require("../models/UserModel");

class UserRepository {
  constructor(db) {
    this.collection = db.collection("users");
  }

  async create(userEntity) {
    const model = new UserModel({
      name: userEntity.name,
      skill: userEntity.skill
    });

    const result = await this.collection.insertOne(model);

    return {
      ...model,
      _id: result.insertedId
    };
  }
}

module.exports = UserRepository;