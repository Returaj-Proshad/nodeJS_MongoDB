class UserDTO {
  constructor(user) {
    this.id = user._id;
    this.name = user.name;
    this.skill = user.skill;
    this.createdAt = user.createdAt;
  }
}

module.exports = UserDTO;