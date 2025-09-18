import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <>
      <NavBar />
      {/* Pasamos el mensaje como "prop" */}
      <ItemListContainer greeting="¡Bienvenido a mi tienda de gorras urbanas!" />
    </>
  );
}

export default App;
