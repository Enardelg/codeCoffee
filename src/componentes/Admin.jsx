import { useState } from "react";
import { useProductos } from "../contex/ProductosContext";
import { supabase } from "../supabaseClient";

function Admin() {
  const { productos, loading, error, refetchProductos } = useProductos();

  const [form, setForm] = useState({
    id: null,
    name: "",
    description: "",
    price: "",
    image_url: "",
    is_active: true,
  });

  const [saving, setSaving] = useState(false);
  const isEditing = Boolean(form.id);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const startNew = () => {
    setForm({
      id: null,
      name: "",
      description: "",
      price: "",
      image_url: "",
      is_active: true,
    });
  };

  const startEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name ?? "",
      description: product.description ?? "",
      price: product.price ?? "",
      image_url: product.image_url ?? "",
      is_active: product.is_active ?? true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image_url: form.image_url,
      is_active: form.is_active,
    };

    let errorSupabase;

    if (isEditing) {
      const { error } = await supabase
        .from("products")
        .update(payload)
        .eq("id", form.id);
      errorSupabase = error;
    } else {
      const { error } = await supabase.from("products").insert(payload);
      errorSupabase = error;
    }

    if (errorSupabase) {
      console.error("Error guardando producto:", errorSupabase);
      alert("Ocurrió un error al guardar el producto.");
    } else {
      await refetchProductos();
      if (!isEditing) startNew();
    }

    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;

    const { error: errorSupabase } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (errorSupabase) {
      console.error("Error eliminando producto:", errorSupabase);
      alert("Ocurrió un error al eliminar el producto.");
    } else {
      await refetchProductos();
      if (form.id === id) startNew();
    }
  };

  return (
    <section className="admin-panel">
      <h2 className="page-title">Panel de administración</h2>

      <div className="admin-summary">
        {loading ? (
          <p>Cargando productos...</p>
        ) : error ? (
          <p style={{ color: "red" }}>Error: {error}</p>
        ) : (
          <p>Total de productos activos: {productos.length}</p>
        )}
      </div>

      <div className="admin-layout">
        {/* Formulario de alta/edición */}
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{isEditing ? "Editar producto" : "Nuevo producto"}</h3>

          <label>
            Nombre
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Descripción
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
            />
          </label>

          <label>
            Precio (ARS)
            <input
              type="number"
              min="0"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            URL de imagen (image_url)
            <input
              type="text"
              name="image_url"
              value={form.image_url}
              onChange={handleChange}
              placeholder="https://...supabase.co/storage/v1/object/public/product-images/archivo.jpg"
            />
          </label>

          <label className="checkbox-inline">
            <input
              type="checkbox"
              name="is_active"
              checked={form.is_active}
              onChange={handleChange}
            />
            Activo
          </label>

          <div className="admin-form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Guardando..."
                : isEditing
                ? "Guardar cambios"
                : "Crear producto"}
            </button>
            {isEditing && (
              <button type="button" onClick={startNew}>
                Cancelar edición
              </button>
            )}
          </div>
        </form>

        {/* Tabla de productos */}
        <div className="admin-table-wrapper">
          <h3>Productos</h3>
          {loading ? (
            <p>Cargando...</p>
          ) : productos.length === 0 ? (
            <p>No hay productos.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Activo</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.image_url && (
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="admin-thumb"
                        />
                      )}
                    </td>
                    <td>{p.name}</td>
                    <td>${Number(p.price).toFixed(2)}</td>
                    <td>{p.is_active ? "Sí" : "No"}</td>
                    <td>
                      <div className="admin-row-actions">
                        <button type="button" onClick={() => startEdit(p)}>
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}

export default Admin;
