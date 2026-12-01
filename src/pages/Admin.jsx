import { subirDatosIniciales, obtenerResumenes, eliminarResumen, onAuthStateChanged, auth, login } from "../firebase.js";
import { useState, useEffect } from "react";

const CardResumen = ({id, title, uni, handleDelete}) => {
    return (
        <div className="px-2 py-3 flex flex-col gap-5 h-full border-slate-300 border rounded-2xl">
            <strong>{title} | <small className="font-medium">{uni}</small></strong>

            <button onClick={()=>{handleDelete(id)}} className="bg-red-500 text-white rounded-2xl mt-auto">Delete</button>
        </div>   
    )
}

function PanelControl(){
    const [listaResumenes, setListaResumenes] = useState([]);

    useEffect(()=>{
        const cargarDatos = async ()=>{
            const datos = await obtenerResumenes();
            setListaResumenes(datos)
        }
        cargarDatos();
    }, [])

    const handleDelete = async (id)=>{
       const continuar = confirm('¿Quieres eliminar el resumen?')
       if (!continuar) return

       const borrado = await eliminarResumen(id);
       if (borrado){
            setListaResumenes(prev => prev.filter((item) => item.id != id))
       }
    }

    return(
        <>
            <h2 className="text-3xl text-center font-semibold my-5">Panel de control</h2>
            <div className="grid grid-cols-4 gap-4 m-5">
                {listaResumenes.map(resumen=>(
                   <CardResumen key={resumen.id} id={resumen.id} title={resumen.title} uni={resumen.uni} handleDelete={handleDelete} />
                ))}
            </div>
        </>
    )
}

function FormularioMateria({ subirDatosIniciales }) {
  const [title, setTitle] = useState("");
  const [uni, setUni] = useState("");
  const [price, setPrice] = useState("");
  const [año, setAño] = useState("");
  const [url, setUrl] = useState("");
  const [urlPDF, setUrlPDF] = useState("");

  // Estado para los módulos y sus listas de temas
  const [nombreModulo, setNombreModulo] = useState("");
  const [temasTexto, setTemasTexto] = useState("");
  const [contenido, setContenido] = useState({});

  const agregarModulo = (e) => {
    e.preventDefault();
    const clave = nombreModulo.trim();
    if (!clave) return;

    const listaTemas = temasTexto
      .split(",")
      .map((tema) => tema.trim())
      .filter(Boolean);

    setContenido((prev) => ({
      ...prev,
      [clave]: listaTemas,
    }));

    setNombreModulo("");
    setTemasTexto("");
  };

  const eliminarModulo = (clave) => {
    setContenido((prev) => {
      const copia = { ...prev };
      delete copia[clave];
      return copia;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevoResumen = {
      title: title.trim(),
      uni: uni.trim(),
      price: Number(price) || 0,
      año: año.trim(),
      url: url.trim(),
      urlPDF: urlPDF.trim(),
      contenido,
    };

    subirDatosIniciales(nuevoResumen);
  };

  return (
    <form onSubmit={handleSubmit} className='flex flex-col items-center my-5'>
        <h2 className="text-3xl font-semibold my-5">Generar resumen</h2>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="title">Título:</label>
        <input
          id="title"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Algebra (Modulos 3 y 4)"
          required
        />
      </div>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="uni">Universidad:</label>
        <input
          id="uni"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="text"
          value={uni}
          onChange={(e) => setUni(e.target.value)}
          placeholder="Siglo 21"
          required
        />
      </div>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="price">Precio:</label>
        <input
          id="price"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="2500"
          required
        />
      </div>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="año">Año:</label>
        <input
          id="año"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="text"
          value={año}
          onChange={(e) => setAño(e.target.value)}
          placeholder="Primer año"
          required
        />
      </div>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="url">URL Imagen:</label>
        <input
          id="url"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="/materia/algebra.png"
        />
      </div>

      <div className='p-3 my-2 bg-slate-100 w-10/12 rounded-2xl'>
        <label htmlFor="urlPDF">URL PDF:</label>
        <input
          id="urlPDF"
          className="w-full p-3 bg-slate-200 rounded-2xl"
          type="text"
          value={urlPDF}
          onChange={(e) => setUrlPDF(e.target.value)}
          placeholder="https://..."
        />
      </div>

      <fieldset className="w-10/12">
        <legend className="text-lg">Contenido (Módulos y temas)</legend>

        <div className="p-3 my-2 bg-slate-100 rounded-2xl">
          <label htmlFor="nombreModulo">Nombre del módulo:</label>
          <input
            id="nombreModulo"
            className="w-full p-3 bg-slate-200 rounded-2xl"
            type="text"
            value={nombreModulo}
            onChange={(e) => setNombreModulo(e.target.value)}
            placeholder="Módulo 3"
          />
        </div>

        <div className="p-3 my-2 bg-slate-100 rounded-2xl">
          <label htmlFor="temasTexto">Temas (separados por coma):</label>
          <textarea
            className="w-full p-3 bg-slate-200 rounded-2xl"
            id="temasTexto"
            value={temasTexto}
            onChange={(e) => setTemasTexto(e.target.value)}
            placeholder="Herramientas matriciales: determinantes, Regla de Cramer, Operaciones elementales"
          />
        </div>

        <button type="button" className="bg-green-600 text-white p-2 rounded-full" onClick={agregarModulo}>
          Agregar módulo
        </button>

        <ul>
          {Object.entries(contenido).map(([modulo, temas]) => (
            <li className="p-3 my-2 bg-slate-100 rounded-2xl flex items-center" key={modulo}>
              <strong className="me-5">{modulo}:</strong> {temas.join(", ")}
              <button type="button" className="bg-red-500 text-white p-2 ms-auto rounded-full" onClick={() => eliminarModulo(modulo)}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <button type="submit" className="bg-pink-500 text-white p-4 mb-10 rounded-full">Guardar materia</button>
    </form>
  );
}

const Admin = ()=>{
    const [visible, setVisible] = useState('form')
    const [user, setUser] = useState(undefined);
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    useEffect(() => onAuthStateChanged(auth, setUser), []);

    if (user === undefined) return <p>Cargando...</p>;
    if (!user) return (
      <form onSubmit={async e => { e.preventDefault(); try { await login(email, pass) } catch { alert("Credenciales inválidas") } }}
            className="flex flex-col gap-3 max-w-sm mx-auto my-10">
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="p-3 bg-slate-200 rounded-2xl" />
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} className="p-3 bg-slate-200 rounded-2xl" />
        <button className="bg-pink-500 text-white p-3 rounded-full">Entrar</button>
      </form>
    );

    return(
        <>
            <div className="flex m-3 gap-4">
                <button type="button" 
                    onClick={()=>{setVisible('form')}}
                    className={`p-3 rounded-xl ${visible == 'form' ? 'text-white bg-pink-500' : 'bg-slate-400'}`}
                >Crear resumen +</button>
                <button type="button" 
                    onClick={()=>{setVisible('panel')}}
                    className={`p-3 rounded-xl ${visible == 'panel' ? 'text-white bg-pink-500' : 'bg-slate-400'}`}
                >Panel de Control</button>
            </div>
            
            {visible === 'form' && <FormularioMateria subirDatosIniciales={subirDatosIniciales} />}
            {visible === 'panel' && <PanelControl />}
        </>
    )
}
export default Admin