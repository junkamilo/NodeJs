import { v4 as uuidv4 } from "uuid";
import { getAgePlugin } from "../plugins/get-age.plugin.js";

const obj = {
  name: "juan",
  cumpleaños: "1 de abril",
};

const makeBuildPerson = ({ name, cumpleaños }) => ({
    id: uuidv4(),
    name,
    cumpleaños,
    age: getAgePlugin(cumpleaños)
});

export const angel = makeBuildPerson(obj);


