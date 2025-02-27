const BoardsPage = () => {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">SCLI App</h1>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="bg-gray-200 rounded-lg shadow-md p-6 text-center">
            <h2 className="text-xl font-semibold">Prospectos Santa Cruz</h2>
          </div>
          <div className="bg-gray-200 rounded-lg shadow-md p-6 text-center">
            <h2 className="text-xl font-semibold">Nuevo Tablero</h2>
          </div>
        </div>
      </div>
    );
  };
  
  export default BoardsPage;
  