import ListItem from "../navigation/ListItem";

function QuickLinks() {
  return (
    <div>
      <h2>Quick Links</h2>
      <ul>
        <ListItem url="/" name="Home" />
        <ListItem url="#" name="Products" />
        <ListItem url="#" name="About" />
      </ul>
    </div>
  );
}

export default QuickLinks;
