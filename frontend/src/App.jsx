function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Sistema de Gestión de Proyectos y Tareas</h1>

      <h2>Registrar Proyecto</h2>

      <form>
        <input
          type="text"
          placeholder="Nombre del Proyecto"
        />
        <br /><br />

        <textarea
          placeholder="Descripción del Proyecto"
        ></textarea>

        <br /><br />

        <button type="submit">
          Guardar Proyecto
        </button>
      </form>

      <hr />

      <h2>Registrar Tarea</h2>

      <form>
        <input
          type="text"
          placeholder="Título de la Tarea"
        />

        <br /><br />

        <textarea
          placeholder="Descripción de la Tarea"
        ></textarea>

        <br /><br />

        <select>
          <option>Pendiente</option>
          <option>En Proceso</option>
          <option>Finalizado</option>
        </select>

        <br /><br />

        <button type="submit">
          Guardar Tarea
        </button>
      </form>
    </div>
  );
}

export default App;