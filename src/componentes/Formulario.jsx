import { useState } from "react";

function Formulario() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí podrías enviar a un backend o a Supabase
    console.log("Contacto:", form);
    setEnviado(true);
  };

  return (
    <section>
      <h2 className="page-title">Contacto</h2>
      <p>Dejanos tu mensaje y nos comunicaremos con vos.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="mensaje"
          rows="4"
          placeholder="Mensaje"
          value={form.mensaje}
          onChange={handleChange}
          required
        />
        <button type="submit">Enviar</button>
        {enviado && <p>¡Gracias! Tu mensaje fue enviado.</p>}
      </form>
    </section>
  );
}

export default Formulario;
