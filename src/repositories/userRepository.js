const UserModel = require("../models/UserModel");
const { ObjectId } = require("mongodb");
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
  
  async findById(id) {
    return await this.collection.findOne({
      _id: new ObjectId(id)
    });
  }
  async findAll() {
    return await this.collection.find().toArray();
  }
}

module.exports = UserRepository;