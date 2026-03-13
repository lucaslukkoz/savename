import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize';
import sequelize from '../config/database';

class Name extends Model<InferAttributes<Name>, InferCreationAttributes<Name>> {
  declare id: CreationOptional<number>;
  declare name: string;
}

Name.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'names',
  }
);

export default Name;
