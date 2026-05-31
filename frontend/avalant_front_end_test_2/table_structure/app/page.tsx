export default function Home() {
  var tableData = [
    { id: 1, name: "Laptop", category: "Electronics", price: 999, stock: 5 },
    { id: 2, name: "Mouse", category: "Accessories", price: 29, stock: 150 },
    { id: 3, name: "Keyboard", category: "Accessories", price: 79, stock: 80 },
    { id: 4, name: "Monitor", category: "Electronics", price: 299, stock: 12 },
  ];
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>{item.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
