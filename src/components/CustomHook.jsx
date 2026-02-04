import useLocalStorage from "../customHook/useLocalStorage";

function CustomHook() {
    const [store,setStore]=useLocalStorage("22");
    return (
    <>
    <div>customHook {store}</div>
    <button onClick={() => setStore("varshiniiiiii")}>Set</button>
    </>);
}
export default CustomHook;