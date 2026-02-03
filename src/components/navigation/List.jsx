import ListItem from "./ListItem";

function List() {
  return (
    <ul>
      <ListItem url="/" name="Home" />
      <ListItem url="#" name="Products" />
      <ListItem url="#" name="About" />
      <ListItem url="#" name="Contact" />
    </ul>
  );
}

export default List;
