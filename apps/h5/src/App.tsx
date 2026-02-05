import { Button, Cell } from "@nutui/nutui-react";
import "@nutui/nutui-react/dist/style.css";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Cell title="Welcome to NutUI React" />
      <div style={{ marginTop: "20px" }}>
        <Button type="primary">Primary Button</Button>
        <Button type="info" style={{ marginLeft: "10px" }}>
          Info Button
        </Button>
      </div>
    </div>
  );
}

export default App;
