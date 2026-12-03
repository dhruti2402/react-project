const CustomFallback = () => {
  throw new Error("Dashboard failed to load!");

  return <h2>Dashboard Content</h2>;
}

export default CustomFallback;