import { Button, Card, Layout, Typography } from "antd";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <Title level={3} style={{ color: "white", margin: 0 }}>
          Admin Panel
        </Title>
      </Header>
      <Content style={{ padding: "50px" }}>
        <Card title="Welcome to Admin">
          <p>This is a React 18 + Ant Design 5 demo.</p>
          <Button type="primary">Antd Primary Button</Button>
        </Card>
      </Content>
    </Layout>
  );
}

export default App;
