// eslint-disable-next-line no-unused-vars, react-refresh/only-export-components
function Counter() {
  // eslint-disable-next-line no-undef
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(prev=>prev + 1);
    setCount(prev=>prev + 1);
    setCount(prev=>prev + 1);
  };

  return (
    <button onClick={handleClick}>
      {count}
    </button>
  );
}