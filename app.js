function obtenerDatosLocalStorage(clave, valorPorDefecto = []) {

    try {

        const datos =
            JSON.parse(
                localStorage.getItem(clave)
            );

        return datos ?? valorPorDefecto;

    } catch (error) {

        console.error(
            `Error leyendo localStorage: ${clave}`,
            error
        );

        return valorPorDefecto;

    }

}


function guardarDatosLocalStorage(clave, datos) {

    try {

        localStorage.setItem(
            clave,
            JSON.stringify(datos)
        );

        return true;

    } catch (error) {

        console.error(
            `Error guardando localStorage: ${clave}`,
            error
        );

        return false;

    }

}


function obtenerUsuarioActual() {

    return obtenerDatosLocalStorage(
        "usuarioActual",
        null
    );

}


function esDirector() {

    const usuario =
        obtenerUsuarioActual();

    return (
        usuario &&
        usuario.rol === "director"
    );

}


function esProfesor() {

    const usuario =
        obtenerUsuarioActual();

    return (
        usuario &&
        usuario.rol === "profesor"
    );

}


function mismoId(id1, id2) {

    return String(id1) === String(id2);

}


function inicializarUsuarios() {

    let usuarios =
        obtenerDatosLocalStorage(
            "usuarios",
            null
        );


    if (!Array.isArray(usuarios)) {

        usuarios = [];

    }


    const directorExiste =
        usuarios.some(
            usuario =>
                usuario.correo ===
                "director@gmail.com"
        );


    if (!directorExiste) {

        usuarios.push({

            id:
                1,

            nombre:
                "Director General",

            correo:
                "director@gmail.com",

            password:
                "123456",

            rol:
                "director",

            estado:
                "Activo"

        });

    }



    const profesorExiste =
        usuarios.some(
            usuario =>
                usuario.correo ===
                "profesor@gmail.com"
        );


    if (!profesorExiste) {

        usuarios.push({

            id:
                2,

            nombre:
                "Profesor Demo",

            correo:
                "profesor@gmail.com",

            password:
                "123456",

            rol:
                "profesor",

            estado:
                "Activo"

        });

    }


    guardarDatosLocalStorage(
        "usuarios",
        usuarios
    );

}


function inicializarProfesores() {

    let profesores =
        obtenerDatosLocalStorage(
            "profesores",
            null
        );


    const usuarios =
        obtenerDatosLocalStorage(
            "usuarios",
            []
        );


    if (!Array.isArray(profesores)) {

        profesores = [];

    }


    const usuariosProfesor =
        usuarios.filter(
            usuario =>
                usuario.rol ===
                "profesor"
        );


    usuariosProfesor.forEach(
        usuario => {

            const existe =
                profesores.some(
                    profesor =>
                        mismoId(
                            profesor.id,
                            usuario.id
                        )
                );


            if (!existe) {

                profesores.push({

                    id:
                        usuario.id,

                    nombre:
                        usuario.nombre,

                    correo:
                        usuario.correo,

                    documento:
                        "",

                    telefono:
                        "",

                    especialidad:
                        "Profesor",

                    estado:
                        usuario.estado ||
                        "Activo"

                });

            }

        }
    );



    profesores =
        profesores.map(
            profesor => {

                const usuario =
                    usuarios.find(
                        usuario =>
                            mismoId(
                                usuario.id,
                                profesor.id
                            )
                    );


                if (!usuario) {

                    return profesor;

                }


                return {

                    ...profesor,

                    nombre:
                        usuario.nombre ||
                        profesor.nombre,

                    correo:
                        usuario.correo ||
                        profesor.correo,

                    estado:
                        usuario.estado ||
                        profesor.estado ||
                        "Activo"

                };

            }
        );


    guardarDatosLocalStorage(
        "profesores",
        profesores
    );

}


inicializarUsuarios();

inicializarProfesores();


const loginForm =
    document.getElementById(
        "loginForm"
    );


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const correo =
                document
                    .getElementById(
                        "loginCorreo"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById(
                        "loginPassword"
                    )
                    .value;


            const usuarios =
                obtenerDatosLocalStorage(
                    "usuarios",
                    []
                );


            const usuario =
                usuarios.find(
                    usuario =>

                        String(
                            usuario.correo
                        )
                        .trim()
                        .toLowerCase() ===
                        correo &&

                        String(
                            usuario.password
                        ) ===
                        String(
                            password
                        )
                );


            if (!usuario) {

                alert(
                    "Correo o contraseña incorrectos."
                );

                return;

            }


            if (
                usuario.estado &&
                usuario.estado ===
                "Inactivo"
            ) {

                alert(
                    "Este usuario se encuentra inactivo."
                );

                return;

            }


            guardarDatosLocalStorage(
                "usuarioActual",
                usuario
            );


            cargarAplicacion();

        }
    );

}


function cargarAplicacion() {

    const usuarioActual =
        obtenerUsuarioActual();


    if (!usuarioActual) {

        return;

    }


    const loginSection =
        document.getElementById(
            "loginSection"
        );


    const appSection =
        document.getElementById(
            "appSection"
        );


    if (loginSection) {

        loginSection
            .classList
            .add("ocultar");

    }


    if (appSection) {

        appSection
            .classList
            .remove("ocultar");

    }


    const usuarioInfo =
        document.getElementById(
            "usuarioInfo"
        );


    if (usuarioInfo) {

        usuarioInfo.innerHTML = `

            ${usuarioActual.nombre}

            (${usuarioActual.rol})

        `;

    }


    const mensajeBienvenida =
        document.getElementById(
            "mensajeBienvenida"
        );


    if (mensajeBienvenida) {

        mensajeBienvenida.innerText =
            `Bienvenido, ${usuarioActual.nombre}`;

    }



    const btnNuevaMateria =
        document.getElementById(
            "btnNuevaMateria"
        );


    if (btnNuevaMateria) {

        if (
            usuarioActual.rol ===
            "director"
        ) {

            btnNuevaMateria
                .classList
                .remove("ocultar");

        } else {

            btnNuevaMateria
                .classList
                .add("ocultar");

        }

    }


    const btnProfesores =
        document.getElementById(
            "btnProfesores"
        );


    if (btnProfesores) {

        if (
            usuarioActual.rol ===
            "director"
        ) {

            btnProfesores
                .classList
                .remove("ocultar");

        } else {

            btnProfesores
                .classList
                .add("ocultar");

        }

    }


    actualizarDashboard();

    cargarMaterias();

    cargarProfesores();

    cargarItinerario();

}


window.addEventListener(
    "DOMContentLoaded",
    function() {

        inicializarUsuarios();

        inicializarProfesores();


        const usuarioActual =
            obtenerUsuarioActual();


        if (usuarioActual) {

            cargarAplicacion();

        }

    }
);


function cerrarSesion() {

    localStorage.removeItem(
        "usuarioActual"
    );

    location.reload();

}


function mostrarVista(vista) {

    const usuarioActual =
        obtenerUsuarioActual();


    if (!usuarioActual) {

        return;

    }


    if (
        vista === "profesores" &&
        usuarioActual.rol !==
        "director"
    ) {

        alert(
            "No tienes permisos para acceder a Profesores."
        );

        return;

    }


    const vistas =
        document.querySelectorAll(
            ".vista"
        );


    vistas.forEach(
        elemento => {

            elemento
                .classList
                .add("ocultar");

        }
    );


    const vistaSeleccionada =
        document.getElementById(
            vista
        );


    if (!vistaSeleccionada) {

        console.error(
            `No existe la vista: ${vista}`
        );

        return;

    }


    vistaSeleccionada
        .classList
        .remove("ocultar");


    const titulo =
        document.getElementById(
            "tituloVista"
        );


    if (!titulo) {

        return;

    }


    switch (vista) {

        case "dashboard":

            titulo.innerText =
                "Dashboard";

            actualizarDashboard();

            break;


        case "materias":

            titulo.innerText =
                "Materias";

            cargarMaterias();

            break;


        case "profesores":

            titulo.innerText =
                "Profesores";

            cargarProfesores();

            break;


        case "itinerario":

            titulo.innerText =
                "Itinerario";

            cargarItinerario();

            break;

    }

}


function abrirFormularioMateria() {

    if (!esDirector()) {

        alert(
            "No tienes permisos para crear materias."
        );

        return;

    }


    const formulario =
        document.getElementById(
            "formularioMateria"
        );


    const form =
        document.getElementById(
            "materiaForm"
        );


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }


    if (form) {

        form.reset();

    }


    const materiaId =
        document.getElementById(
            "materiaId"
        );


    if (materiaId) {

        materiaId.value = "";

    }


    const titulo =
        document.getElementById(
            "tituloFormulario"
        );


    if (titulo) {

        titulo.innerText =
            "Crear materia";

    }

}


function cerrarFormularioMateria() {

    const formulario =
        document.getElementById(
            "formularioMateria"
        );


    if (formulario) {

        formulario
            .classList
            .add("ocultar");

    }

}


const materiaForm =
    document.getElementById(
        "materiaForm"
    );


if (materiaForm) {

    materiaForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            if (!esDirector()) {

                alert(
                    "No tienes permisos."
                );

                return;

            }


            const nombre =
                document
                    .getElementById(
                        "nombreMateria"
                    )
                    .value
                    .trim();


            const codigo =
                document
                    .getElementById(
                        "codigoMateria"
                    )
                    .value
                    .trim();


            const semestre =
                document
                    .getElementById(
                        "semestreMateria"
                    )
                    .value;


            const profesor =
                document
                    .getElementById(
                        "profesorMateria"
                    )
                    .value
                    .trim();


            const correoProfesor =
                document
                    .getElementById(
                        "correoProfesor"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const programa =
                document
                    .getElementById(
                        "programaMateria"
                    )
                    .value
                    .trim();


            const creditos =
                document
                    .getElementById(
                        "creditosMateria"
                    )
                    .value;


            const grupo =
                document
                    .getElementById(
                        "grupoMateria"
                    )
                    .value
                    .trim();


            const usuarios =
                obtenerDatosLocalStorage(
                    "usuarios",
                    []
                );


            const profesorRegistrado =
                usuarios.find(
                    usuario =>

                        String(
                            usuario.correo
                        )
                        .trim()
                        .toLowerCase() ===
                        correoProfesor &&

                        usuario.rol ===
                        "profesor"
                );


            if (!profesorRegistrado) {

                alert(
                    "El profesor no está registrado en el sistema."
                );

                return;

            }


            if (
                profesorRegistrado.estado ===
                "Inactivo"
            ) {

                alert(
                    "No puedes asignar una materia a un profesor inactivo."
                );

                return;

            }


            const nombreProfesorReal =
                profesorRegistrado.nombre;


            let materias =
                obtenerDatosLocalStorage(
                    "materias",
                    []
                );


            const id =
                document
                    .getElementById(
                        "materiaId"
                    )
                    .value;

            if (!id) {

                const nuevaMateria = {

                    id:
                        Date.now(),

                    nombre,

                    codigo,

                    semestre,

                    profesor:
                        nombreProfesorReal,

                    correoProfesor,

                    programa,

                    creditos,

                    grupo

                };


                materias.push(
                    nuevaMateria
                );

            }


            else {

                const materiaExistente =
                    materias.find(
                        materia =>
                            mismoId(
                                materia.id,
                                id
                            )
                    );


                materias =
                    materias.map(
                        materia => {

                            if (
                                mismoId(
                                    materia.id,
                                    id
                                )
                            ) {

                                return {

                                    id:
                                        materia.id,

                                    nombre,

                                    codigo,

                                    semestre,

                                    profesor:
                                        nombreProfesorReal,

                                    correoProfesor,

                                    programa,

                                    creditos,

                                    grupo

                                };

                            }


                            return materia;

                        }
                    );


                if (!materiaExistente) {

                    alert(
                        "No se encontró la materia que intentas editar."
                    );

                    return;

                }

            }


            guardarDatosLocalStorage(
                "materias",
                materias
            );


            alert(
                "Materia guardada correctamente."
            );


            cerrarFormularioMateria();

            cargarMaterias();

            actualizarDashboard();

        }
    );

}

function cargarMaterias() {

    const usuarioActual =
        obtenerUsuarioActual();


    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const contenedor =
        document.getElementById(
            "contenedorMaterias"
        );


    if (!contenedor) {

        return;

    }


    const sinMaterias =
        document.getElementById(
            "sinMaterias"
        );


    const contador =
        document.getElementById(
            "contadorMaterias"
        );


    const textoFiltro =
        document.getElementById(
            "textoFiltroMaterias"
        );


    contenedor.innerHTML = "";

    let materiasMostrar =
        [...materias];


    if (
        usuarioActual &&
        usuarioActual.rol ===
        "profesor"
    ) {

        materiasMostrar =
            materias.filter(
                materia =>

                    String(
                        materia.correoProfesor
                    )
                    .trim()
                    .toLowerCase() ===
                    String(
                        usuarioActual.correo
                    )
                    .trim()
                    .toLowerCase()
            );

    }


    const buscador =
        document.getElementById(
            "buscarMateria"
        );


    const filtro =
        document.getElementById(
            "filtroSemestre"
        );


    const textoBusqueda =
        buscador
            ? buscador.value
                .toLowerCase()
                .trim()
            : "";


    const semestreSeleccionado =
        filtro
            ? filtro.value
            : "";


    materiasMostrar =
        materiasMostrar.filter(
            materia => {

                const nombre =
                    String(
                        materia.nombre ||
                        ""
                    )
                    .toLowerCase();


                const codigo =
                    String(
                        materia.codigo ||
                        ""
                    )
                    .toLowerCase();


                const profesor =
                    String(
                        materia.profesor ||
                        ""
                    )
                    .toLowerCase();


                const coincideBusqueda =

                    nombre.includes(
                        textoBusqueda
                    )

                    ||

                    codigo.includes(
                        textoBusqueda
                    )

                    ||

                    profesor.includes(
                        textoBusqueda
                    );


                const coincideSemestre =

                    semestreSeleccionado === ""

                    ||

                    String(
                        materia.semestre
                    ) ===
                    String(
                        semestreSeleccionado
                    );


                return (

                    coincideBusqueda &&

                    coincideSemestre

                );

            }
        );

    if (contador) {

        contador.textContent =
            materiasMostrar.length;

    }


    if (textoFiltro) {

        if (
            textoBusqueda ||
            semestreSeleccionado
        ) {

            textoFiltro.textContent =
                "Resultados según los filtros";

        } else {

            textoFiltro.textContent =
                "Mostrando todas las materias";

        }

    }


    if (
        materiasMostrar.length ===
        0
    ) {

        if (sinMaterias) {

            sinMaterias
                .classList
                .remove("ocultar");

        }

        return;

    }


    if (sinMaterias) {

        sinMaterias
            .classList
            .add("ocultar");

    }


    materiasMostrar.forEach(
        materia => {

            let acciones = "";


            if (
                usuarioActual &&
                usuarioActual.rol ===
                "director"
            ) {

                acciones = `

                    <div class="materia-acciones">

                        <button
                            class="materia-btn-editar"
                            onclick="editarMateria(${materia.id})"
                        >
                            ✏️ Editar
                        </button>

                        <button
                            class="materia-btn-eliminar"
                            onclick="eliminarMateria(${materia.id})"
                        >
                            🗑️ Eliminar
                        </button>

                    </div>

                `;

            }


            contenedor.innerHTML += `

                <article class="materia-card">

                    <div class="materia-top">

                        <span class="materia-codigo">
                            ${materia.codigo || "SIN CÓDIGO"}
                        </span>

                        <span class="materia-semestre">
                            Semestre ${materia.semestre || "-"}
                        </span>

                    </div>


                    <h3>
                        ${materia.nombre || "Sin nombre"}
                    </h3>


                    <div class="materia-info">

                        <div class="materia-dato">

                            <div class="materia-dato-icon">
                                👨‍🏫
                            </div>

                            <div class="materia-dato-text">

                                <span>
                                    Profesor
                                </span>

                                <strong>
                                    ${materia.profesor || "Sin asignar"}
                                </strong>

                            </div>

                        </div>


                        <div class="materia-dato">

                            <div class="materia-dato-icon">
                                📧
                            </div>

                            <div class="materia-dato-text">

                                <span>
                                    Correo
                                </span>

                                <strong>
                                    ${materia.correoProfesor || "Sin correo"}
                                </strong>

                            </div>

                        </div>


                        <div class="materia-dato">

                            <div class="materia-dato-icon">
                                🎓
                            </div>

                            <div class="materia-dato-text">

                                <span>
                                    Programa
                                </span>

                                <strong>
                                    ${materia.programa || "Sin programa"}
                                </strong>

                            </div>

                        </div>

                    </div>


                    <div class="materia-extra">

                        <div class="materia-extra-box">

                            <span>
                                Créditos
                            </span>

                            <strong>
                                ${materia.creditos || "-"}
                            </strong>

                        </div>


                        <div class="materia-extra-box">

                            <span>
                                Grupo
                            </span>

                            <strong>
                                ${materia.grupo || "-"}
                            </strong>

                        </div>

                    </div>


                    ${acciones}

                </article>

            `;

        }
    );

}


function filtrarMaterias() {

    cargarMaterias();

}


function editarMateria(id) {

    if (!esDirector()) {

        alert(
            "No tienes permisos."
        );

        return;

    }


    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const materia =
        materias.find(
            materia =>
                mismoId(
                    materia.id,
                    id
                )
        );


    if (!materia) {

        alert(
            "Materia no encontrada."
        );

        return;

    }


    document
        .getElementById(
            "materiaId"
        )
        .value =
            materia.id;


    document
        .getElementById(
            "nombreMateria"
        )
        .value =
            materia.nombre || "";


    document
        .getElementById(
            "codigoMateria"
        )
        .value =
            materia.codigo || "";


    document
        .getElementById(
            "semestreMateria"
        )
        .value =
            materia.semestre || "";


    document
        .getElementById(
            "profesorMateria"
        )
        .value =
            materia.profesor || "";


    document
        .getElementById(
            "correoProfesor"
        )
        .value =
            materia.correoProfesor || "";


    document
        .getElementById(
            "programaMateria"
        )
        .value =
            materia.programa || "";


    document
        .getElementById(
            "creditosMateria"
        )
        .value =
            materia.creditos || "";


    document
        .getElementById(
            "grupoMateria"
        )
        .value =
            materia.grupo || "";


    const titulo =
        document.getElementById(
            "tituloFormulario"
        );


    if (titulo) {

        titulo.innerText =
            "Editar materia";

    }


    const formulario =
        document.getElementById(
            "formularioMateria"
        );


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }

}


function eliminarMateria(id) {

    if (!esDirector()) {

        alert(
            "No tienes permisos."
        );

        return;

    }


    let materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const materia =
        materias.find(
            materia =>
                mismoId(
                    materia.id,
                    id
                )
        );


    if (!materia) {

        alert(
            "Materia no encontrada."
        );

        return;

    }


    const confirmar =
        confirm(
            `¿Estás seguro de eliminar la materia "${materia.nombre}"?`
        );


    if (!confirmar) {

        return;

    }


    materias =
        materias.filter(
            materia =>
                !mismoId(
                    materia.id,
                    id
                )
        );


    guardarDatosLocalStorage(
        "materias",
        materias
    );


    cargarMaterias();

    actualizarDashboard();


    alert(
        "Materia eliminada correctamente."
    );

}



function abrirFormularioProfesor() {

    if (!esDirector()) {

        alert(
            "No tienes permisos para gestionar profesores."
        );

        return;

    }


    const formulario =
        document.getElementById(
            "formularioProfesor"
        );


    const profesorForm =
        document.getElementById(
            "profesorForm"
        );


    if (profesorForm) {

        profesorForm.reset();

    }


    const profesorId =
        document.getElementById(
            "profesorId"
        );


    if (profesorId) {

        profesorId.value = "";

    }


    const titulo =
        document.getElementById(
            "tituloFormularioProfesor"
        );


    if (titulo) {

        titulo.innerText =
            "Crear profesor";

    }


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }

}


function cerrarFormularioProfesor() {

    const formulario =
        document.getElementById(
            "formularioProfesor"
        );


    if (formulario) {

        formulario
            .classList
            .add("ocultar");

    }

}


const profesorForm =
    document.getElementById(
        "profesorForm"
    );


if (profesorForm) {

    profesorForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            if (!esDirector()) {

                alert(
                    "No tienes permisos para gestionar profesores."
                );

                return;

            }


            const nombre =
                document
                    .getElementById(
                        "nombreProfesor"
                    )
                    .value
                    .trim();


            const correo =
                document
                    .getElementById(
                        "correoProfesorRegistro"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const documento =
                document
                    .getElementById(
                        "documentoProfesor"
                    )
                    .value
                    .trim();


            const telefono =
                document
                    .getElementById(
                        "telefonoProfesor"
                    )
                    .value
                    .trim();


            const especialidad =
                document
                    .getElementById(
                        "especialidadProfesor"
                    )
                    .value
                    .trim();


            const estado =
                document
                    .getElementById(
                        "estadoProfesor"
                    )
                    .value;


            const id =
                document
                    .getElementById(
                        "profesorId"
                    )
                    .value;


            let usuarios =
                obtenerDatosLocalStorage(
                    "usuarios",
                    []
                );


            let profesores =
                obtenerDatosLocalStorage(
                    "profesores",
                    []
                );


            const correoExiste =
                usuarios.some(
                    usuario =>

                        String(
                            usuario.correo
                        )
                        .trim()
                        .toLowerCase() ===
                        correo &&

                        usuario.rol ===
                        "profesor" &&

                        !mismoId(
                            usuario.id,
                            id
                        )
                );


            if (correoExiste) {

                alert(
                    "Ya existe un profesor registrado con ese correo."
                );

                return;

            }



            const documentoExiste =
                documento &&
                profesores.some(
                    profesor =>

                        String(
                            profesor.documento ||
                            ""
                        )
                        .trim() ===
                        documento &&

                        !mismoId(
                            profesor.id,
                            id
                        )
                );


            if (documentoExiste) {

                alert(
                    "Ya existe un profesor registrado con ese documento."
                );

                return;

            }


            if (!id) {

                const nuevoId =
                    Date.now();


                const nuevoProfesor = {

                    id:
                        nuevoId,

                    nombre,

                    correo,

                    documento,

                    telefono,

                    especialidad,

                    estado

                };


                profesores.push(
                    nuevoProfesor
                );


                const nuevoUsuario = {

                    id:
                        nuevoId,

                    nombre,

                    correo,

                    password:
                        "123456",

                    rol:
                        "profesor",

                    estado

                };


                usuarios.push(
                    nuevoUsuario
                );


                guardarDatosLocalStorage(
                    "profesores",
                    profesores
                );


                guardarDatosLocalStorage(
                    "usuarios",
                    usuarios
                );


                alert(
                    "Profesor creado correctamente.\n\nContraseña inicial: 123456"
                );

            }


            else {

                const profesorAnterior =
                    profesores.find(
                        profesor =>
                            mismoId(
                                profesor.id,
                                id
                            )
                    );


                if (!profesorAnterior) {

                    alert(
                        "No se encontró el profesor que intentas editar."
                    );

                    return;

                }


                const correoAnterior =
                    profesorAnterior.correo;



                profesores =
                    profesores.map(
                        profesor => {

                            if (
                                mismoId(
                                    profesor.id,
                                    id
                                )
                            ) {

                                return {

                                    ...profesor,

                                    nombre,

                                    correo,

                                    documento,

                                    telefono,

                                    especialidad,

                                    estado

                                };

                            }


                            return profesor;

                        }
                    );


                let usuarioEncontrado =
                    false;


                usuarios =
                    usuarios.map(
                        usuario => {

                            if (
                                mismoId(
                                    usuario.id,
                                    id
                                ) &&
                                usuario.rol ===
                                "profesor"
                            ) {

                                usuarioEncontrado =
                                    true;


                                return {

                                    ...usuario,

                                    nombre,

                                    correo,

                                    estado

                                };

                            }


                            return usuario;

                        }
                    );


                if (!usuarioEncontrado) {

                    usuarios.push({

                        id:
                            Number(id),

                        nombre,

                        correo,

                        password:
                            "123456",

                        rol:
                            "profesor",

                        estado

                    });

                }


                let materias =
                    obtenerDatosLocalStorage(
                        "materias",
                        []
                    );


                materias =
                    materias.map(
                        materia => {

                            const pertenece =
                                String(
                                    materia.correoProfesor ||
                                    ""
                                )
                                .trim()
                                .toLowerCase() ===
                                String(
                                    correoAnterior ||
                                    ""
                                )
                                .trim()
                                .toLowerCase();


                            if (pertenece) {

                                return {

                                    ...materia,

                                    profesor:
                                        nombre,

                                    correoProfesor:
                                        correo

                                };

                            }


                            return materia;

                        }
                    );


                guardarDatosLocalStorage(
                    "materias",
                    materias
                );


                let itinerario =
                    obtenerDatosLocalStorage(
                        "itinerario",
                        []
                    );


                itinerario =
                    itinerario.map(
                        clase => {

                            const pertenece =
                                String(
                                    clase.correoProfesor ||
                                    ""
                                )
                                .trim()
                                .toLowerCase() ===
                                String(
                                    correoAnterior ||
                                    ""
                                )
                                .trim()
                                .toLowerCase();


                            if (pertenece) {

                                return {

                                    ...clase,

                                    correoProfesor:
                                        correo

                                };

                            }


                            return clase;

                        }
                    );


                guardarDatosLocalStorage(
                    "itinerario",
                    itinerario
                );


                guardarDatosLocalStorage(
                    "profesores",
                    profesores
                );


                guardarDatosLocalStorage(
                    "usuarios",
                    usuarios
                );


                const actual =
                    obtenerUsuarioActual();


                if (
                    actual &&
                    mismoId(
                        actual.id,
                        id
                    )
                ) {

                    const usuarioActualizado =
                        usuarios.find(
                            usuario =>
                                mismoId(
                                    usuario.id,
                                    id
                                )
                        );


                    if (usuarioActualizado) {

                        guardarDatosLocalStorage(
                            "usuarioActual",
                            usuarioActualizado
                        );

                    }

                }


                alert(
                    "Profesor actualizado correctamente."
                );

            }


            cerrarFormularioProfesor();

            cargarProfesores();

            cargarMaterias();

            cargarItinerario();

            actualizarDashboard();

        }
    );

}


function cargarProfesores() {

    const usuarioActual =
        obtenerUsuarioActual();


    if (
        !usuarioActual ||
        usuarioActual.rol !==
        "director"
    ) {

        return;

    }


    const profesores =
        obtenerDatosLocalStorage(
            "profesores",
            []
        );


    const contenedor =
        document.getElementById(
            "contenedorProfesores"
        );


    if (!contenedor) {

        return;

    }


    const contador =
        document.getElementById(
            "contadorProfesores"
        );


    const textoFiltro =
        document.getElementById(
            "textoFiltroProfesores"
        );


    const sinProfesores =
        document.getElementById(
            "sinProfesores"
        );


    contenedor.innerHTML = "";


    const buscador =
        document.getElementById(
            "buscarProfesor"
        );


    const textoBusqueda =
        buscador
            ? buscador.value
                .toLowerCase()
                .trim()
            : "";


    const profesoresMostrar =
        profesores.filter(
            profesor => {

                const nombre =
                    String(
                        profesor.nombre ||
                        ""
                    )
                    .toLowerCase();


                const correo =
                    String(
                        profesor.correo ||
                        ""
                    )
                    .toLowerCase();


                const documento =
                    String(
                        profesor.documento ||
                        ""
                    )
                    .toLowerCase();


                const especialidad =
                    String(
                        profesor.especialidad ||
                        ""
                    )
                    .toLowerCase();


                return (

                    nombre.includes(
                        textoBusqueda
                    )

                    ||

                    correo.includes(
                        textoBusqueda
                    )

                    ||

                    documento.includes(
                        textoBusqueda
                    )

                    ||

                    especialidad.includes(
                        textoBusqueda
                    )

                );

            }
        );


    if (contador) {

        contador.textContent =
            profesoresMostrar.length;

    }


    if (textoFiltro) {

        textoFiltro.textContent =
            textoBusqueda
                ? "Resultados según la búsqueda"
                : "Mostrando todos los profesores";

    }


    if (
        profesoresMostrar.length ===
        0
    ) {

        if (sinProfesores) {

            sinProfesores
                .classList
                .remove("ocultar");

        }

        return;

    }


    if (sinProfesores) {

        sinProfesores
            .classList
            .add("ocultar");

    }


    profesoresMostrar.forEach(
        profesor => {

            const estado =
                profesor.estado ||
                "Activo";


            const claseEstado =
                estado ===
                "Activo"

                    ? "profesor-activo"

                    : "profesor-inactivo";


            const nombre =
                profesor.nombre ||
                "Profesor sin nombre";


            const correo =
                profesor.correo ||
                "Sin correo";


            const documento =
                profesor.documento ||
                "No registrado";


            const telefono =
                profesor.telefono ||
                "No registrado";


            const especialidad =
                profesor.especialidad ||
                "No registrada";


            contenedor.innerHTML += `

                <article class="profesor-card">

                    <div class="profesor-card-top">

                        <div class="profesor-avatar">
                            👨‍🏫
                        </div>

                        <span class="${claseEstado}">
                            ${estado}
                        </span>

                    </div>


                    <div class="profesor-card-body">

                        <span class="profesor-etiqueta">
                            PROFESOR
                        </span>

                        <h3>
                            ${nombre}
                        </h3>


                        <div class="profesor-datos">

                            <div class="profesor-dato">

                                <span>
                                    📧
                                </span>

                                <div>

                                    <small>
                                        Correo
                                    </small>

                                    <strong>
                                        ${correo}
                                    </strong>

                                </div>

                            </div>


                            <div class="profesor-dato">

                                <span>
                                    🪪
                                </span>

                                <div>

                                    <small>
                                        Documento
                                    </small>

                                    <strong>
                                        ${documento}
                                    </strong>

                                </div>

                            </div>


                            <div class="profesor-dato">

                                <span>
                                    📱
                                </span>

                                <div>

                                    <small>
                                        Teléfono
                                    </small>

                                    <strong>
                                        ${telefono}
                                    </strong>

                                </div>

                            </div>


                            <div class="profesor-dato">

                                <span>
                                    🎓
                                </span>

                                <div>

                                    <small>
                                        Especialidad
                                    </small>

                                    <strong>
                                        ${especialidad}
                                    </strong>

                                </div>

                            </div>

                        </div>

                    </div>


                    <div class="profesor-acciones">

                        <button
                            class="materia-btn-editar"
                            onclick="editarProfesor(${profesor.id})"
                        >
                            ✏️ Editar
                        </button>


                        <button
                            class="materia-btn-eliminar"
                            onclick="eliminarProfesor(${profesor.id})"
                        >
                            🗑️ Eliminar
                        </button>

                    </div>

                </article>

            `;

        }
    );

}


function filtrarProfesores() {

    cargarProfesores();

}


function editarProfesor(id) {

    if (!esDirector()) {

        alert(
            "No tienes permisos."
        );

        return;

    }


    const profesores =
        obtenerDatosLocalStorage(
            "profesores",
            []
        );


    const profesor =
        profesores.find(
            profesor =>
                mismoId(
                    profesor.id,
                    id
                )
        );


    if (!profesor) {

        alert(
            "Profesor no encontrado."
        );

        return;

    }


    document
        .getElementById(
            "profesorId"
        )
        .value =
            profesor.id;


    document
        .getElementById(
            "nombreProfesor"
        )
        .value =
            profesor.nombre || "";


    document
        .getElementById(
            "correoProfesorRegistro"
        )
        .value =
            profesor.correo || "";


    document
        .getElementById(
            "documentoProfesor"
        )
        .value =
            profesor.documento || "";


    document
        .getElementById(
            "telefonoProfesor"
        )
        .value =
            profesor.telefono || "";


    document
        .getElementById(
            "especialidadProfesor"
        )
        .value =
            profesor.especialidad || "";


    document
        .getElementById(
            "estadoProfesor"
        )
        .value =
            profesor.estado || "Activo";


    const titulo =
        document.getElementById(
            "tituloFormularioProfesor"
        );


    if (titulo) {

        titulo.innerText =
            "Editar profesor";

    }


    const formulario =
        document.getElementById(
            "formularioProfesor"
        );


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }

}


function eliminarProfesor(id) {

    if (!esDirector()) {

        alert(
            "No tienes permisos."
        );

        return;

    }


    let profesores =
        obtenerDatosLocalStorage(
            "profesores",
            []
        );


    const profesor =
        profesores.find(
            profesor =>
                mismoId(
                    profesor.id,
                    id
                )
        );


    if (!profesor) {

        alert(
            "Profesor no encontrado."
        );

        return;

    }


    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const materiasProfesor =
        materias.filter(
            materia =>

                String(
                    materia.correoProfesor ||
                    ""
                )
                .trim()
                .toLowerCase() ===
                String(
                    profesor.correo ||
                    ""
                )
                .trim()
                .toLowerCase()
        );


    const mensajeMaterias =
        materiasProfesor.length > 0

            ? `\n\nEste profesor tiene ${materiasProfesor.length} materia(s) asignada(s).`

            : "";


    const confirmar =
        confirm(
            `¿Estás seguro de eliminar al profesor "${profesor.nombre}"?${mensajeMaterias}\n\nTambién se eliminará su acceso al sistema.`
        );


    if (!confirmar) {

        return;

    }


    profesores =
        profesores.filter(
            profesorActual =>
                !mismoId(
                    profesorActual.id,
                    id
                )
        );


    guardarDatosLocalStorage(
        "profesores",
        profesores
    );


    let usuarios =
        obtenerDatosLocalStorage(
            "usuarios",
            []
        );


    usuarios =
        usuarios.filter(
            usuario =>

                !(
                    mismoId(
                        usuario.id,
                        id
                    )

                    &&

                    usuario.rol ===
                    "profesor"
                )
        );


    guardarDatosLocalStorage(
        "usuarios",
        usuarios
    );



    let materiasActualizadas =
        materias.map(
            materia => {

                const pertenece =
                    String(
                        materia.correoProfesor ||
                        ""
                    )
                    .trim()
                    .toLowerCase() ===
                    String(
                        profesor.correo ||
                        ""
                    )
                    .trim()
                    .toLowerCase();


                if (pertenece) {

                    return {

                        ...materia,

                        profesor:
                            "Sin profesor",

                        correoProfesor:
                            ""

                    };

                }


                return materia;

            }
        );


    guardarDatosLocalStorage(
        "materias",
        materiasActualizadas
    );


    let itinerario =
        obtenerDatosLocalStorage(
            "itinerario",
            []
        );


    itinerario =
        itinerario.filter(
            clase =>

                String(
                    clase.correoProfesor ||
                    ""
                )
                .trim()
                .toLowerCase() !==
                String(
                    profesor.correo ||
                    ""
                )
                .trim()
                .toLowerCase()
        );


    guardarDatosLocalStorage(
        "itinerario",
        itinerario
    );


    cerrarFormularioProfesor();

    cargarProfesores();

    cargarMaterias();

    cargarItinerario();

    actualizarDashboard();


    alert(
        "Profesor eliminado correctamente."
    );

}


function actualizarDashboard() {

    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const usuarios =
        obtenerDatosLocalStorage(
            "usuarios",
            []
        );


    const itinerario =
        obtenerDatosLocalStorage(
            "itinerario",
            []
        );


    const profesores =
        usuarios.filter(
            usuario =>
                usuario.rol ===
                "profesor"
        );


    const totalMaterias =
        document.getElementById(
            "totalMaterias"
        );


    const totalProfesores =
        document.getElementById(
            "totalProfesores"
        );


    const totalClases =
        document.getElementById(
            "totalClases"
        );


    if (totalMaterias) {

        totalMaterias.innerText =
            materias.length;

    }


    if (totalProfesores) {

        totalProfesores.innerText =
            profesores.length;

    }


    const usuarioActual =
        obtenerUsuarioActual();


    let clasesMostrar =
        itinerario;


    if (
        usuarioActual &&
        usuarioActual.rol ===
        "profesor"
    ) {

        clasesMostrar =
            itinerario.filter(
                clase =>

                    String(
                        clase.correoProfesor ||
                        ""
                    )
                    .trim()
                    .toLowerCase() ===
                    String(
                        usuarioActual.correo ||
                        ""
                    )
                    .trim()
                    .toLowerCase()
            );

    }


    if (totalClases) {

        totalClases.innerText =
            clasesMostrar.length;

    }

}


function abrirFormularioItinerario() {

    if (!esProfesor()) {

        alert(
            "El itinerario solo puede ser gestionado por el profesor."
        );

        return;

    }


    cargarMateriasItinerario();


    const formulario =
        document.getElementById(
            "formularioItinerario"
        );


    const form =
        document.getElementById(
            "itinerarioForm"
        );


    if (form) {

        form.reset();

    }


    const itinerarioId =
        document.getElementById(
            "itinerarioId"
        );


    if (itinerarioId) {

        itinerarioId.value = "";

    }


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }

}


function cerrarFormularioItinerario() {

    const formulario =
        document.getElementById(
            "formularioItinerario"
        );


    if (formulario) {

        formulario
            .classList
            .add("ocultar");

    }

}


function cargarMateriasItinerario() {

    const usuarioActual =
        obtenerUsuarioActual();


    if (
        !usuarioActual ||
        usuarioActual.rol !==
        "profesor"
    ) {

        return;

    }


    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const select =
        document.getElementById(
            "itinerarioMateria"
        );


    if (!select) {

        return;

    }


    select.innerHTML = `

        <option value="">
            Seleccione una materia
        </option>

    `;


    const materiasProfesor =
        materias.filter(
            materia =>

                String(
                    materia.correoProfesor ||
                    ""
                )
                .trim()
                .toLowerCase() ===
                String(
                    usuarioActual.correo ||
                    ""
                )
                .trim()
                .toLowerCase()
        );


    materiasProfesor.forEach(
        materia => {

            select.innerHTML += `

                <option value="${materia.id}">
                    ${materia.nombre} (${materia.codigo})
                </option>

            `;

        }
    );


    if (
        materiasProfesor.length ===
        0
    ) {

        select.innerHTML = `

            <option value="">
                No tienes materias asignadas
            </option>

        `;

    }

}


const itinerarioForm =
    document.getElementById(
        "itinerarioForm"
    );


if (itinerarioForm) {

    itinerarioForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const usuarioActual =
                obtenerUsuarioActual();


            if (
                !usuarioActual ||
                usuarioActual.rol !==
                "profesor"
            ) {

                alert(
                    "No tienes permisos para gestionar el itinerario."
                );

                return;

            }


            const materiaId =
                document
                    .getElementById(
                        "itinerarioMateria"
                    )
                    .value;


            const fecha =
                document
                    .getElementById(
                        "fechaClase"
                    )
                    .value;


            const tema =
                document
                    .getElementById(
                        "temaClase"
                    )
                    .value
                    .trim();


            const actividad =
                document
                    .getElementById(
                        "actividadClase"
                    )
                    .value
                    .trim();


            const observaciones =
                document
                    .getElementById(
                        "observacionesClase"
                    )
                    .value
                    .trim();


            const materias =
                obtenerDatosLocalStorage(
                    "materias",
                    []
                );


            const materia =
                materias.find(
                    materia =>
                        mismoId(
                            materia.id,
                            materiaId
                        )
                );


            if (!materia) {

                alert(
                    "Selecciona una materia válida."
                );

                return;

            }


            if (
                String(
                    materia.correoProfesor ||
                    ""
                )
                .trim()
                .toLowerCase() !==
                String(
                    usuarioActual.correo ||
                    ""
                )
                .trim()
                .toLowerCase()
            ) {

                alert(
                    "No puedes registrar clases de otra materia."
                );

                return;

            }


            let itinerario =
                obtenerDatosLocalStorage(
                    "itinerario",
                    []
                );


            const id =
                document
                    .getElementById(
                        "itinerarioId"
                    )
                    .value;


            if (!id) {

                const nuevaClase = {

                    id:
                        Date.now(),

                    materiaId:
                        materia.id,

                    fecha,

                    tema,

                    actividad,

                    observaciones,

                    correoProfesor:
                        usuarioActual.correo

                };


                itinerario.push(
                    nuevaClase
                );

            }


            else {

                let encontrada =
                    false;


                itinerario =
                    itinerario.map(
                        clase => {

                            if (
                                mismoId(
                                    clase.id,
                                    id
                                )
                            ) {

                                encontrada =
                                    true;


                                return {

                                    ...clase,

                                    materiaId:
                                        materia.id,

                                    fecha,

                                    tema,

                                    actividad,

                                    observaciones,

                                    correoProfesor:
                                        usuarioActual.correo

                                };

                            }


                            return clase;

                        }
                    );


                if (!encontrada) {

                    alert(
                        "No se encontró la clase que intentas editar."
                    );

                    return;

                }

            }


            guardarDatosLocalStorage(
                "itinerario",
                itinerario
            );


            alert(
                "Clase guardada correctamente."
            );


            cerrarFormularioItinerario();

            cargarItinerario();

            actualizarDashboard();

        }
    );

}


function cargarItinerario() {

    const usuarioActual =
        obtenerUsuarioActual();


    const tabla =
        document.getElementById(
            "tablaItinerario"
        );


    if (!tabla) {

        return;

    }


    tabla.innerHTML = "";


    if (!usuarioActual) {

        return;

    }


    const itinerario =
        obtenerDatosLocalStorage(
            "itinerario",
            []
        );


    const materias =
        obtenerDatosLocalStorage(
            "materias",
            []
        );


    const clasesProfesor =
        itinerario.filter(
            clase =>

                String(
                    clase.correoProfesor ||
                    ""
                )
                .trim()
                .toLowerCase() ===
                String(
                    usuarioActual.correo ||
                    ""
                )
                .trim()
                .toLowerCase()
        );


    clasesProfesor.forEach(
        clase => {

            const materia =
                materias.find(
                    materia =>
                        mismoId(
                            materia.id,
                            clase.materiaId
                        )
                );


            if (!materia) {

                return;

            }


            tabla.innerHTML += `

                <tr>

                    <td>
                        ${clase.fecha || ""}
                    </td>

                    <td>
                        ${materia.nombre || ""}
                    </td>

                    <td>
                        ${clase.tema || ""}
                    </td>

                    <td>
                        ${clase.actividad || ""}
                    </td>

                    <td>
                        ${clase.observaciones || ""}
                    </td>

                    <td>

                        <button
                            class="btn-editar"
                            onclick="editarClase(${clase.id})"
                        >
                            Editar
                        </button>

                        <button
                            class="btn-eliminar"
                            onclick="eliminarClase(${clase.id})"
                        >
                            Eliminar
                        </button>

                    </td>

                </tr>

            `;

        }
    );

}



function editarClase(id) {

    const usuarioActual =
        obtenerUsuarioActual();


    if (!usuarioActual) {

        return;

    }


    const itinerario =
        obtenerDatosLocalStorage(
            "itinerario",
            []
        );


    const clase =
        itinerario.find(
            clase =>
                mismoId(
                    clase.id,
                    id
                )
        );


    if (!clase) {

        alert(
            "Clase no encontrada."
        );

        return;

    }


    if (
        String(
            clase.correoProfesor ||
            ""
        )
        .trim()
        .toLowerCase() !==
        String(
            usuarioActual.correo ||
            ""
        )
        .trim()
        .toLowerCase()
    ) {

        alert(
            "No puedes editar esta clase."
        );

        return;

    }


    cargarMateriasItinerario();


    document
        .getElementById(
            "itinerarioId"
        )
        .value =
            clase.id;


    document
        .getElementById(
            "itinerarioMateria"
        )
        .value =
            clase.materiaId;


    document
        .getElementById(
            "fechaClase"
        )
        .value =
            clase.fecha || "";


    document
        .getElementById(
            "temaClase"
        )
        .value =
            clase.tema || "";


    document
        .getElementById(
            "actividadClase"
        )
        .value =
            clase.actividad || "";


    document
        .getElementById(
            "observacionesClase"
        )
        .value =
            clase.observaciones || "";


    const formulario =
        document.getElementById(
            "formularioItinerario"
        );


    if (formulario) {

        formulario
            .classList
            .remove("ocultar");

    }

}

function eliminarClase(id) {

    const usuarioActual =
        obtenerUsuarioActual();


    if (!usuarioActual) {

        return;

    }


    let itinerario =
        obtenerDatosLocalStorage(
            "itinerario",
            []
        );


    const clase =
        itinerario.find(
            clase =>
                mismoId(
                    clase.id,
                    id
                )
        );


    if (!clase) {

        alert(
            "Clase no encontrada."
        );

        return;

    }


    if (
        String(
            clase.correoProfesor ||
            ""
        )
        .trim()
        .toLowerCase() !==
        String(
            usuarioActual.correo ||
            ""
        )
        .trim()
        .toLowerCase()
    ) {

        alert(
            "No puedes eliminar esta clase."
        );

        return;

    }


    const confirmar =
        confirm(
            "¿Estás seguro de eliminar esta clase?"
        );


    if (!confirmar) {

        return;

    }


    itinerario =
        itinerario.filter(
            claseActual =>
                !mismoId(
                    claseActual.id,
                    id
                )
        );


    guardarDatosLocalStorage(
        "itinerario",
        itinerario
    );


    alert(
        "Clase eliminada correctamente."
    );


    cargarItinerario();

    actualizarDashboard();

}