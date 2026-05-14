import { useSelector } from "react-redux";
import AddCustomer from './AddCustomer';
import CustomerList from './CustomerList';
 
function Home() {
  // useSelector reads state from the Redux store
  // state.customers refers to the "customers" key we defined in store.js
  const customers = useSelector((state) => state.customers);
 
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Customer Manager</h1>
      <div style={styles.layout}>
        <AddCustomer />
        <CustomerList customers={customers} />
      </div>
    </div>
  );
}
 
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f9fafb",
    padding: "40px 24px",
    fontFamily: "system-ui, sans-serif",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "28px",
    textAlign: "center",
  },
  layout: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    justifyContent: "center",
    alignItems: "flex-start",
  },
};
 
export default Home;